//Todos.reducer.ts
export interface ToDo {
    id: string;
    title: string;
    notes: string;
    date: string;
}

export interface ToDosState {
    todosArr: ToDo[];
}

const INITIAL_STATE: ToDosState = {
    todosArr: [],
};

export const todosReducer = (state = INITIAL_STATE, action: any) => {
    switch (action.type) {
        case 'ADD_TODO'://Action will be defined next
        console.log('Action:', action, ' State:', state);
            return {
                ...state,
                todosArr: [...state.todosArr, action.payload],
            };
        default:
            return state;
    }
};

//Create corresponding type for a reducer
export interface ToDosReducer {
    todos: ReturnType<typeof todosReducer>;
}

/*In above code you can see we have defined a interface ToDo. 
Each todo item is created with the data defined by the interface.*/