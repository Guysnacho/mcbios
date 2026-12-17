import { UserAvatar } from "./UserAvatar";

export const User = ({
  fname,
  lname,
  access,
}: {
  fname: string | undefined | null;
  lname: string | undefined | null;
  /** admin | member */
  access: "admin" | "member" | undefined | null;
}) => (
  <div className="flex">
    <UserAvatar name={[fname, lname].filter(Boolean).join(" ")} />
    <div className="ml-3">
      <p className="font-bold">
        {fname} {lname}
      </p>
      <p className="text-sm">
        {access === "admin" ? "MCBIOS Admin" : "MCBIOS Member"}
      </p>
    </div>
  </div>
);
