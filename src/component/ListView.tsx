import { ListViewtype } from "@/types/ListViewtype";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
  DialogHeader,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LuPenLine } from "react-icons/lu";
import { FaTrashAlt } from "react-icons/fa";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

type Props = {
  param: ListViewtype;
};

async function EditTodo(formData: FormData) {
  "use server";

  const id = Number(formData.get("id"));
  const title = formData.get("title") as string;
  const desc = formData.get("desc") as string;

  if (!id) return;

  await prisma.user.update({
    where: { id },
    data: {
      title,
      desc,
    },
  });

  revalidatePath("/");
}

async function DeleteTodo(formData: FormData) {
  "use server";

  const id = Number(formData.get("id"));

  if (!id) return;

  await prisma.user.delete({
    where: { id },
  });

  revalidatePath("/");
}

const ListView = ({ param }: Props) => {
  return (
    <Card>
      <CardContent className="flex items-center justify-between">

        <div className="flex-col text-2xl">
            <h1>{param.title}</h1>
        <h1>{ param.desc}</h1>
        </div>

        <div className="flex items-center gap-3">

          <Dialog>
            <DialogTrigger asChild>
              <button type="button">
                <LuPenLine />
              </button>
            </DialogTrigger>

            <DialogContent>
              <DialogHeader>
                <DialogTitle>Edit Task</DialogTitle>
              </DialogHeader>

              <form action={EditTodo} className="space-y-4 bg-amber-800 font-black  p-8">

                <input
                  type="hidden"
                  name="id"
                  defaultValue={String(param.id)}
                  className="border-none"
                />

                <div>
                  <label htmlFor="title">Title</label>
                  <Input
                    id="title"
                    name="title"
                    defaultValue={param.title}
                    className="text-2xl border-none  outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="desc">Description</label>
                  <Input
                    id="desc"
                    name="desc"
                    defaultValue={param.desc}
                    className="text-2xl border-none outline-none"
                  />
                </div>

                <Button type="submit">
                  Update
                </Button>

              </form>
            </DialogContent>
          </Dialog>

          <form action={DeleteTodo}>
            <input
              type="hidden"
              name="id"
              defaultValue={String(param.id)}
             
            />

            <button type="submit">
              <FaTrashAlt />
            </button>
          </form>

        </div>

      </CardContent>
    </Card>
  );
};

export default ListView;