import { combineReducers } from "@reduxjs/toolkit";
import boardsReducer from "./boards/slice";

const rootReducer = combineReducers({
    boards: boardsReducer
  });
  
  export default rootReducer;