import { useState } from 'react'
import './App.css'
import { TodoList } from './components/todos/TodoList'
import { TodoItem } from './components/todos/TodoItem'



const list = [   {
    workSpace: 'Personal',
    titleList: 'Lunes', 
  }
]



export function App() {
  return (
    <section>
      {
        list.map(({workSpace,titleList,items}) => (
          <TodoList
            workSpace={workSpace}
            titleList={titleList}
            items={items}>
          </TodoList>
        ))
      }
    
    </section>
  )
}