import { prisma } from "./prisma";

export type Task = {
  id: string;
  title: string;
  done: boolean;
};

export type Group = {
  id: string;
  name: string;
  subject: string;
  memberCount: number;
  tasks: Task[];
};

export async function getGroups(): Promise<Group[]> {
  return prisma.group.findMany({
    include: { tasks: true },
    orderBy: { createdAt: "asc" },
  });
}

export async function getGroupById(id: string): Promise<Group | null> {
  return prisma.group.findUnique({
    where: { id },
    include: { tasks: true },
  });
}

type NewGroupInput = {
  name: string;
  subject: string;
  memberCount: number;
};

export async function createGroup(input: NewGroupInput) {
  return prisma.group.create({
    data: {
      name: input.name,
      subject: input.subject,
      memberCount: input.memberCount ?? 1,
    },
    include: { tasks: true },
  });
}

type UpdateGroupInput = Partial<
  Omit<Group, "id" | "tasks">
>;

export async function updateGroup(
  id: string,
  updates: UpdateGroupInput
): Promise<Group | undefined> {
  try {
    return await prisma.group.update({
      where: { id },
      data: updates,
      include: { tasks: true },
    });
  } catch {
    return undefined;
  }
}

export async function deleteGroup(id: string): Promise<boolean> {
  try {
    await prisma.group.delete({
      where: { id },
    });

    return true;
  } catch {
    return false;
  }
}

export async function createTask(
  groupId: string,
  title: string
): Promise<Task | undefined> {
  const group = await prisma.group.findUnique({
    where: { id: groupId },
  });

  if (!group) {
    return undefined;
  }

  return prisma.task.create({
    data: {
      title,
      groupId,
    },
  });
}

export async function getTaskById(
  groupId: string,
  taskId: string
): Promise<Task | undefined> {
  const task = await prisma.task.findFirst({
    where: {
      id: taskId,
      groupId,
    },
  });

  if (!task) {
    return undefined;
  }

  return task;
}

type UpdateTaskInput = Partial<{
  title: string;
  done: boolean;
}>;

export async function updateTask(
  groupId: string,
  taskId: string,
  updates: UpdateTaskInput
): Promise<Task | undefined> {
  const task = await prisma.task.findFirst({
    where: {
      id: taskId,
      groupId,
    },
  });

  if (!task) {
    return undefined;
  }

  return prisma.task.update({
    where: { id: taskId },
    data: updates,
  });
}

export async function deleteTask(
  groupId: string,
  taskId: string
): Promise<boolean> {
  const result = await prisma.task.deleteMany({
    where: {
      id: taskId,
      groupId: groupId,
    },
  });

  return result.count > 0;
}
