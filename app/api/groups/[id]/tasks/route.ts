import { createTask, getGroupById } from "@/lib/data";
import { NextResponse } from "next/server";

type RouteProps = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: Request, { params }: RouteProps) {
  const { id } = await params;
  const group = await getGroupById(id);

  if (!group) {
    return NextResponse.json({ error: "Group not found" }, { status: 404 });
  }

  return NextResponse.json(group.tasks);
}

export async function POST(request: Request, { params }: RouteProps) {
  const { id } = await params;
  const body = await request.json();

  if (!body.title) {
    return NextResponse.json(
      { error: "Title field is required" },
      { status: 400 }
    );
  }

  const newTask = await createTask(id, body.title);

  if (!newTask) {
    return NextResponse.json({ error: "Group does not exist" }, { status: 404 });
  }

  return NextResponse.json(newTask, { status: 201 });
}

