import { sendRequest } from "./api.js";
import { renderPostsCard } from "./ui.js";

const postsContainer = document.querySelector("#posts-list");
const searchInput = document.querySelector("#post-search");
const tagFilter = document.querySelector("#tag-filter");
const resultsMessage = document.querySelector("#post-results");

async function getUserWithPostsAndComments() {
    const { users } = await sendRequest("users?limit=0"); // {users}
    const { posts } = await sendRequest("posts?limit=0"); // {posts}
    const { comments } = await sendRequest("comments?limit=0");

    const userWithPosts = users.map((user) => ({
        ...user,
        posts: posts
            .filter((post) => post.userId == user.id)
            .map((post) => ({
                ...post,
                comments: comments.filter((comment) => comment.postId == post.id),
            })),
    }));

    return userWithPosts;
}

function renderFilteredPosts(users) {
    const searchTerm = searchInput.value.trim().toLowerCase();
    const selectedTag = tagFilter.value;

    const filteredUsers = users
        .map((user) => ({
            ...user,
            posts: user.posts.filter((post) => {
                const searchableText = [
                    post.title,
                    post.body,
                    ...(post.tags || []),
                    user.firstName,
                    user.maidenName,
                    user.lastName,
                ]
                    .filter(Boolean)
                    .join(" ")
                    .toLowerCase();

                return (
                    (!searchTerm || searchableText.includes(searchTerm)) &&
                    (!selectedTag || post.tags?.includes(selectedTag))
                );
            }),
        }))
        .filter((user) => user.posts.length > 0);

    const postCount = filteredUsers.reduce((total, user) => total + user.posts.length, 0);
    resultsMessage.textContent = `${postCount} ${postCount === 1 ? "post" : "posts"} found`;
    renderPostsCard(
        filteredUsers,
        postsContainer,
        "No posts match your search. Try another keyword or tag.",
    );
}

function populateTagFilter(users) {
    const tags = [...new Set(users.flatMap((user) => user.posts.flatMap((post) => post.tags || [])))].sort();

    tags.forEach((tag) => {
        const option = document.createElement("option");
        option.value = tag;
        option.textContent = `#${tag}`;
        tagFilter.append(option);
    });
}

async function initializePosts() {
    const users = await getUserWithPostsAndComments();
    populateTagFilter(users);
    renderFilteredPosts(users);
    searchInput.addEventListener("input", () => renderFilteredPosts(users));
    tagFilter.addEventListener("change", () => renderFilteredPosts(users));
}

initializePosts();

