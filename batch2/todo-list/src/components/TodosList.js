import React from 'react'
// import Swal from 'sweetalert2'

const TodosList=({todos,setTodos,setEditTodo})=> {
    const handleEdit = ({ id }) => {
      const findTodo = todos.find((todo) => todo.id === id);
      setEditTodo(findTodo)
    }
    const handleDelete=({id})=>{
        setTodos(todos.filter((todo) => todo.id!==id))
    }
    const handleCompleted=(todo)=>{
        setTodos(
            todos.map((item) => {
                if (item.id===todo.id){
                    return {...item,completed:!item.completed}
                }
                return item;
            })
        )
    }
    // const handleEditWithSwal = (todo) => {
    //     Swal.fire({
    //       title: 'Edit your todo',
    //       input: 'text',
    //       inputValue: todo.title,
    //       showCancelButton: true,
    //       inputValidator: (value) => {
    //         if (!value) {
    //           return 'You need to write something!';
    //         }
    //       },
    //     }).then((result) => {
    //       if (result.isConfirmed) {
    //         const updatedTitle = result.value;
    //         setTodos((prevTodos) =>
    //           prevTodos.map((item) =>
    //             item.id === todo.id ? { ...item, title: updatedTitle } : item
    //           )
    //         );
    //       }
    //     });
    // };
  return (
    <div>
      {todos.map((todo) => [
            <li className='list-item' key={todo.id}>
                <input type='text' disabled='true' value={todo.title} className={`list ${todo.completed?"completed":""}`} onChange={(event)=>event.preventDefault()}>
                </input>
                <div>
                    <button className='button-completed' onClick={()=>handleCompleted(todo)}>
                        <i class="fa fa-check-circle"></i>
                    </button>
                    <button className='button-edit' onClick={()=>handleEdit(todo)}>
                        <i class="fa fa-edit"></i>
                    </button>
                    <button className='button-delete' onClick={()=>handleDelete(todo)}>
                        <i class="fa fa-trash"></i>
                    </button>
                </div>
            </li>
        ])
      }
    </div>
  )
}

export default TodosList
