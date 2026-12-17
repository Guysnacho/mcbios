import { Avatar } from "@ark-ui/react/avatar";

const SIZES = { sm: "size-9", lg: "size-11", xl: "size-12" };

export function UserAvatar({
  name,
  size = "lg",
}: {
  name?: string;
  size?: keyof typeof SIZES;
}) {
  const initials = name
    ?.split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
  return (
    <Avatar.Root
      className={` ${SIZES[size]} inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-zinc-100 text-sm font-medium dark:bg-zinc-700`}
    >
      <Avatar.Fallback>{initials || "U"}</Avatar.Fallback>
      <Avatar.Image
        src="https://api.dicebear.com/9.x/thumbs/png?seed=Lily&size=75"
        alt=""
        className="size-full object-cover"
      />
    </Avatar.Root>
  );
}
