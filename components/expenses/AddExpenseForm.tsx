
import createExpense from "@/actions/create-expense-action";
import { DialogTitle } from "@headlessui/react";
import { useParams } from "next/navigation";
import { useEffect } from "react";
import { useFormState } from "react-dom";
import { toast } from "react-toastify";
import ErrorMessage from "../ui/ErrorMessage";
import ExpenseForm from "./ExpenseForm";
//Extraemos la funcion se la pasamos al otro lado la de close modal la extrameos la funcion 
//
export default function AddExpenseForm({closeModal}:{closeModal:()=>void}) {
    //los params solo los puede leer server compinet pero para que lso tome un client component
    //ya que tenemos que enviar 
    // como es un objeto sacamos la propiedad del id
    const {id}=useParams()
   
    const createExpenseWithBudgetId=createExpense.bind(null,+id)
    //usamos useformstate para conectar el action
    //le pasamos el action con el Bind
    const[state,dispatch]=useFormState(createExpenseWithBudgetId,{
        errors:[],
        success:''
    })
    //Va depender que este estado este useeffect

    useEffect(()=>{
        if(state.success){
            toast.success(state.success)
            closeModal()
        }

    },[state])
  return (
    <>
      <DialogTitle
        as="h3"
        className="font-black text-4xl text-purple-950 my-5"
      >
        Agregar Gasto
      </DialogTitle>

      <p className="text-xl font-bold">Llena el formulario y crea un {''}
        <span className="text-amber-500">gasto</span>
      </p>
      {
        //mostramos el componete con su mensaje aprtir de kio que halla en el state
      state.errors.map(error=><ErrorMessage key={error}>{error}</ErrorMessage>)
      }
      <form
        className="bg-gray-100 shadow-lg rounded-lg p-10 mt-10 border"
        noValidate
        action={dispatch}
      >
        <ExpenseForm/>
        <input
          type="submit"
          className="bg-amber-500 w-full p-3 text-white uppercase font-bold hover:bg-amber-600 cursor-pointer transition-colors"
          value='Registrar Gasto'
        />
      </form>
    </>
  )
}