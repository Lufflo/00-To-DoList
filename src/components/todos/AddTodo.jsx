import './AddTodo.css'
export function AddTodo ({children, onClick, disabled}) {

    return (
            <button 
                className="td-button" 
                onClick={onClick}
                disabled={disabled}
            > 
            {children}
            </button>
    )
}