import { deleteTask, getTaskById, updateTask } from "@/lib/data";
import { NextResponse } from "next/server";

type RouteProps = {
  params: Promise<{ id: string; taskId: string }>;
};

export async function GET(_request: Request, { params }: RouteProps) {
  const { id, taskId } = await params;

  const task = await getTaskById(id, taskId);

  if (!task) {
    return NextResponse.json({ error: "Task not found" }, { status: 404 });
  }

  return NextResponse.json(task);
}

export async function PATCH(request: Request, { params }: RouteProps) {
  const { id, taskId } = await params;
  const body = await request.json();

  if (body.title !== undefined && typeof body.title !== "string") {
    return NextResponse.json(
      { error: "Title must be a string" },
      { status: 400 }
    );
  }

  if (body.done !== undefined && typeof body.done !== "boolean") {
    return NextResponse.json(
      { error: "Done must be a boolean" },
      { status: 400 }
    );
  }

  const updates: { title?: string; done?: boolean } = {};

  if (body.title !== undefined) {
    updates.title = body.title;
  }

  if (body.done !== undefined) {
    updates.done = body.done;
  }

  try {
    const updatedTask = await updateTask(id, taskId, updates);

    if (!updatedTask) {
      return NextResponse.json(
        { error: "Task not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(updatedTask);
  } catch (error) {
    console.error("PATCH ERROR:", error);

    return NextResponse.json(
      { error: "Failed to update task" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: RouteProps
) {
  const { id, taskId } = await params;

  try {
    const task = await getTaskById(id, taskId);

    if (!task) {
      return NextResponse.json(
        { error: "Task not found" },
        { status: 404 }
      );
    }

    await deleteTask(id, taskId);

    return NextResponse.json({
      message: "Task deleted successfully",
    });
  } catch (error) {
    console.error("DELETE ERROR:", error);

    return NextResponse.json(
      { error: "Failed to delete task" },
      { status: 500 }
    );
  }
}
