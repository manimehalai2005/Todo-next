import ListView from "@/component/ListView"
import NewListButton from "@/component/NewListButton"
import { prisma } from "@/lib/prisma"
import { ListViewtype } from "@/types/ListViewtype"



type Props = {}

const page = async  (props:Props) => {
  const myList:ListViewtype[] = await prisma.User.findMany({
    select:{
      id:true,title:true,desc:true
    }

  })
  return (
    <div className='flex-col  justify-center items-center p-4 gap-4 space-y-22'>
      <div className='flex  justify-between items-center'>
        <h1 className='text-2xl font-bold'>my list view</h1>
        <NewListButton/>
      </div>
      <div className="text-2xl">
        {myList.map((task)=>{
        return( 
           <ListView key={task.id} param={task}/>
        )
       })}
      </div>
     
    </div>
  )
}

export default page
