import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

const useFollow = () => {
	const queryClient = useQueryClient();

	const { mutate: follow, isPending } = useMutation({
		mutationFn: async (userId) => {
            try {
                const res = await fetch(`/api/users/follow/${userId}`, {
                    method: "POST",
                    credentials: "include",
                });

				const data = await res.json();
				if (!res.ok) {
					throw new Error(data.error || "Something went wrong!");
				}
				return;
			} catch (error) {
				throw new Error(error.message);
			}
		},
		onSuccess: () => {
            Promise.all([
                queryClient.invalidateQueries({ queryKey: ["suggestedUsers"] }),
                queryClient.invalidateQueries({ queryKey: ["authUser"] }),
                queryClient.invalidateQueries({ queryKey: ["userProfile"] }),
            ]);
		},
		onError: (error) => {
			toast.error(error.message);
		},
	});

	return { follow, isPending };
};

export const useFollowTag = () => {
	const queryClient = useQueryClient();
	const { mutate: followTag, isPending } = useMutation({
		mutationFn: async (tag) => {
			try {
				const res = await fetch(`/api/users/follow-tag`, {
					method: "POST",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({ tag }),
				});
				const data = await res.json();
				if (!res.ok) {
					throw new Error(data.error || "Something went wrong!");
				}
				return data;
			} catch (error) {
				throw new Error(error.message);
			}
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["authUser"] });
		},
		onError: (error) => {
			toast.error(error.message);
		},
	});
	return { followTag, isPending };
};

export const useUnfollowTag = () => {
	const queryClient = useQueryClient();
	const { mutate: unfollowTag, isPending } = useMutation({
		mutationFn: async (tag) => {
			try {
				const res = await fetch(`/api/users/unfollow-tag`, {
					method: "POST",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({ tag }),
				});
				const data = await res.json();
				if (!res.ok) {
					throw new Error(data.error || "Something went wrong!");
				}
				return data;
			} catch (error) {
				throw new Error(error.message);
			}
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["authUser"] });
		},
		onError: (error) => {
			toast.error(error.message);
		},
	});
	return { unfollowTag, isPending };
};

export default useFollow;