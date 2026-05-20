let data = {
  arr: [
    "wake up early",
    "eat healthy",
    "exercise daily"
  ]
};

function Reducer(state = data, action) {

  switch (action.type) {

    case "Add_Iteam":

      return {
        ...state,
        arr: [...state.arr, action.payload]
      };

    case "Delete_Iteam":

      return {
        ...state,
        arr: state.arr.filter(
          (item, index) => index !== action.payload
        )
      };

    case "Update_Iteam":

      let newArr = [...state.arr];

      newArr[action.payload.index] =
        action.payload.newText;

      return {
        ...state,
        arr: newArr
      };

    default:
      return state;
  }
}

export default Reducer;