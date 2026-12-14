"use server"

import getToken from "@/src/auth/token"
import { DraftBudgetSchema, ErrorResponseSchema, SucccessSchema } from "@/src/schemas"

//darle forma a una estructura de un dato
type ActionStateType={
    errors:string[]
    success:string
}
//como le estamos pasando el primer Parametro entonces el primer parametro es ese id
//ya tenemos el params listo para el server action
export default async function createExpense(budgetId:number,prevState:ActionStateType,formData:FormData){
    //Extraemos de Formdata
 const expenseData={
    name:formData.get('name'),
    amount:formData.get('amount')
 }
 //validamos y le pasamos los mensaje de error
 const expense=DraftBudgetSchema.safeParse(expenseData)

 //validamos con zod para ver si los datos estan llegando con el formato correcto
 if(!expense.success){
    return{
        errors:expense.error.issues.map(issue=>issue.message),
        success:''
    }

 }
 //Generar Gasto
 //Obtenemos el Tokeb
 const token=getToken()
 //Definimos la url
 const url=`${process.env.API_URL}/budgets/${budgetId}/expenses`
const req=await fetch(url,{
    method:'POST',
    headers:{
        'Content-type':'application/json',
        'Authorization': `Bearer ${token}`
    },
    body:JSON.stringify({
        name:expense.data.name,
        amount:expense.data.amount,
    })
})
//mandamos la respuesta en formato json
const json=await req.json()

if(!req.ok){
    //parse ya ejeucta  el aborte de la peticion lanza una expecion
    const {error}=ErrorResponseSchema.parse(json)
    return{
        errors:[error],
        success:''
    }
}
//ya que todo este bien
const success=SucccessSchema.parse(json)
//retornamos la firma que es del Type de Prevstate
return{
    errors:[],
    success:success
}
}