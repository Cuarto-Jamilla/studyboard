import TaskItem from "@/components/TaskItem";
import { getGroupById, getTasksByGroupId } from "@/lib/data";

export default async function GroupPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const group = getGroupById(id);
  const tasks = getTasksByGroupId(id);

  if (!group) {
    return <h1>Group not found</h1>;
  }

  return (  
    <div>
      <h1>{group.name}</h1>
      <h2>{group.subject}</h2>
      <h3>{group.memberCount} members</h3>

      <ul className="mt-4 space-y-2">
        {tasks.map((task) => (
          <TaskItem key={task.id} task={task} />
        ))}
      </ul>
    </div>
  );
}