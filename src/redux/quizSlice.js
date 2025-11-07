import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

//fetch questions
export const fetchQuestions=createAsyncThunk(
  "quiz/fetchQuestions",
  async()=>{
    const response=await axios.get("http://localhost:5001/questions");
    return response.data;
  }
);

export const fetchResults=createAsyncThunk(
  "quiz/fetchResults",
  async()=>{
    const response=await axios.get("http://localhost:5001/results");
    return response.data;
  }
);
const QUESTIONS_PER_SECTION=5;

const initialState={
  questions:[],
  currentSection:0,
  currentQuestionIndex:0,
  showSectionIntro:true,
  answers:{},
  result:null,
  resultsData:[],
  loading:false,
  error:null,
};
const quizSlice=createSlice({
  name:"quiz",
  initialState,
  reducers:{
    selectAnswer:(state,action)=>{
      const{id,trait,value}=action.payload;
      state.answers[id]={trait,value};
    },
    showSectionIntro:(state,action)=>{
      state.showSectionIntro=action.payload;
    },
    nextQuestion:(state)=>{
      state.currentQuestionIndex += 1;
    },
    prevQuestion:(state)=>{
      if(state.currentQuestionIndex > state.currentSection * QUESTIONS_PER_SECTION){
        state.currentQuestionIndex -= 1;
      }
    },
    nextSection:(state)=>{
      const totalSections=Math.ceil(state.questions.length / QUESTIONS_PER_SECTION);
      if(state.currentSection < totalSections - 1){
        state.currentSection += 1;
        state.currentQuestionIndex=state.currentSection * QUESTIONS_PER_SECTION;
        state.showSectionIntro=true;
      }
      else{
        //calculte final mbti result
        const counts={E:0,I:0,S:0,N:0,T:0,F:0,J:0,P:0};
        const scoreMap={
          "Strongly Disagree":-2,
          Disagree:-1,
          Neutral:0,
          Agree:1,
          "Strongly Agree":2,
        };
        Object.values(state.answers).forEach((ans)=>{
          const score=scoreMap[ans.value];
          const[first,second]=ans.trait.split("/");
          if(score > 0) counts[first] += Math.abs(score);
          else if(score < 0) counts[second] += Math.abs(score);
        });
        state.result=
        (counts.E >= counts.I ? "E" : "I")+
        (counts.S >= counts.N ? "S" : "N")+
        (counts.T >= counts.F ? "T" : "F")+
        (counts.J >= counts.P ? "J" : "P");
      }
    },
    resetQuiz:(state)=>{
      state.currentSection=0;
      state.currentQuestionIndex=0;
      state.showSectionIntro=true;
      state.answers={};
      state.result=null;
    },
  },
  extraReducers:(builder)=>{
    builder
    .addCase(fetchQuestions.pending,(state)=>{
      state.loading=true;
    })
    .addCase(fetchQuestions.fulfilled,(state,action)=>{
      state.loading=false;
      state.questions=action.payload;
    })
    .addCase(fetchQuestions.rejected,(state,action)=>{
      state.loading=false;
      state.error=action.error.message;
    })
    .addCase(fetchResults.fulfilled,(state,action)=>{
      state.resultsData=action.payload;
    });
  },
});
export const{
  selectAnswer,
  nextQuestion,
  prevQuestion,
  nextSection,
  showSectionIntro,
  resetQuiz
}=quizSlice.actions;
export default quizSlice.reducer;