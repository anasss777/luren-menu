import { User } from "@/types/user";

export const searchUsers = (searchTerm: string, users: User[]) => {
  const filteredUser = users?.filter(
    (user) =>
      user.phone
        ?.toString()
        ?.toLocaleLowerCase()
        .includes(searchTerm.toLocaleLowerCase()) ||
      user.name?.toLocaleLowerCase().includes(searchTerm.toLocaleLowerCase()),
  );

  return filteredUser;
};
