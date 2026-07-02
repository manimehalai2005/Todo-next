import { AlertDialogHeader } from "@/components/ui/alert-dialog";
import {Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger,} from "@/components/ui/dialog";
import { prisma } from "@/lib/prisma";
import { Button, Input } from "@base-ui/react";
import { revalidatePath } from "next/cache";



type Props = {}

async function createtask(formData:FormData) {
    "use server"
    const title=formData.get("title") as string
    const description=formData.get("description") as string
    await prisma.user.create({
        data:{
            title,desc:description??"",
            updatedAt:new Date()
        }
    })
    revalidatePath("/")
}




const NewListButton = (props:Props) => {
  return (
    <div>
        <Dialog>
            <DialogTrigger asChild>
                <Button>create new</Button>
            </DialogTrigger>
            <DialogContent>
                <AlertDialogHeader>
                    <DialogTitle>add new</DialogTitle>
                </AlertDialogHeader>
                <form action={createtask}>
                    <div className="grid gap-4">
                        <div className="grid gap-3">
                            <label htmlFor="title">title</label>
                            <Input name="title" id="title" placeholder="title"/>
                        </div>
                        <div className="grid gap-3">
                            <label htmlFor="description">title</label>
                            <Input name="description" id="description" placeholder="description"/>
                        </div>
                        <Button type="submit">submit</Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
      
    </div>
  )
}

export default NewListButton
