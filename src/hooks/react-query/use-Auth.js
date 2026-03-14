import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const USERS_KEY = "users";

export const useUsers = () => {
  return useQuery({
    queryKey: ["users"],
    queryFn: () => {
      const users = localStorage.getItem(USERS_KEY);
      return users ? JSON.parse(users) : [];
    },
  });
};

export const useCreateUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data) => {
      const usersJSON = localStorage.getItem(USERS_KEY);
      const users = usersJSON ? JSON.parse(usersJSON) : [];

      const newUser = { id: Date.now(), ...data };
      const updatedUsers = [...users, newUser];

      localStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers));

      return newUser;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["users"]);
    },
  });
};

export const useUpdateUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (updatedUser) => {
      const usersJSON = localStorage.getItem(USERS_KEY);
      const users = usersJSON ? JSON.parse(usersJSON) : [];

      const updatedUsers = users.map((user) =>
        user.id === updatedUser.id ? { ...user, ...updatedUser } : user
      );

      localStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers));
      return updatedUser;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["users"]);
    },
  });
};

export const useDeleteUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => {
      const usersJSON = localStorage.getItem(USERS_KEY);
      const users = usersJSON ? JSON.parse(usersJSON) : [];

      const updatedUsers = users.filter((user) => user.id !== id);
      localStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers));
      return id;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["users"]);
    },
  });
};
