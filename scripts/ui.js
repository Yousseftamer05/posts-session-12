export function renderPostsCard(data = [], parent, emptyMessage = "No users found.") {
    let html = "";

    // Loop through users
    data.forEach((user) => {
        html += `
            <section class="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">

                <!-- User Profile -->
                <div class="flex items-center justify-between gap-4 flex-wrap p-5 sm:p-6 bg-slate-50/80 border-b border-slate-200">

                    <div class="flex items-center gap-4 min-w-0">

                        <div class="w-14 h-14 shrink-0 rounded-full bg-white border border-slate-200 overflow-hidden">
                            <img
                                src="${user.image}"
                                alt="${user.firstName}"
                                loading="lazy"
                                class="w-full h-full object-cover"
                            >
                        </div>

                        <div class="min-w-0">
                            <h2 class="text-lg font-semibold text-slate-900">
                                ${user.firstName} ${user.maidenName || ""} ${user.lastName}
                            </h2>

                            <p class="text-sm text-slate-500 break-all">
                                ${user.email}
                            </p>
                        </div>

                    </div>

                    <div class="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-600">
                        <i class="ph ph-article text-lg"></i>
                        <span>${user.posts?.length || 0} Posts</span>
                    </div>

                </div>

                <!-- User Posts -->
                <div class="p-4 sm:p-6 space-y-5">

                    ${
                        user.posts?.length
                            ? user.posts
                                  .map(
                                      (post) => `
                        <article class="border border-slate-200 rounded-xl overflow-hidden">

                            <!-- Post Content -->
                            <div class="p-5">

                                <div class="flex items-center justify-between mb-3">
                                    <span class="text-xs font-medium uppercase tracking-wider text-slate-400">
                                        Post #${post.id}
                                    </span>

                                    <i class="ph ph-article text-xl text-slate-400"></i>
                                </div>

                                <h3 class="text-xl font-semibold text-slate-900 leading-snug mb-3">
                                    ${post.title}
                                </h3>

                                <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
                                    ${post.body}
                                </p>

                                <!-- Tags -->
                                <div class="flex items-center flex-wrap gap-2 mt-5">

                                    ${(post.tags || [])
                                        .map(
                                            (tag) => `
                                        <span class="inline-flex items-center gap-1 bg-sky-50 text-sky-700 border border-sky-100 px-3 py-1 rounded-full text-xs font-medium">
                                            #${tag}
                                        </span>
                                    `,
                                        )
                                        .join("")}

                                </div>

                            </div>

                            <!-- Post Reactions -->
                            <div class="flex items-center justify-between flex-wrap gap-4 px-5 py-4 border-t border-slate-100">

                                <div class="flex items-center flex-wrap gap-5">

                                    <div class="flex items-center gap-1.5 text-emerald-600 text-sm font-medium">
                                        <i class="ph ph-thumbs-up text-xl"></i>
                                        <span>${post.reactions?.likes || 0}</span>
                                    </div>

                                    <div class="flex items-center gap-1.5 text-rose-500 text-sm font-medium">
                                        <i class="ph ph-thumbs-down text-xl"></i>
                                        <span>${post.reactions?.dislikes || 0}</span>
                                    </div>

                                    <div class="flex items-center gap-1.5 text-slate-500 text-sm">
                                        <i class="ph ph-eye text-xl"></i>
                                        <span>${post.views || 0}</span>
                                    </div>

                                </div>

                                <div class="flex items-center gap-1.5 text-slate-500 text-sm">
                                    <i class="ph ph-chat-circle text-xl"></i>
                                    <span>${post.comments?.length || 0} Comments</span>
                                </div>

                            </div>

                            <!-- Comments Section -->
                            <details class="group bg-slate-50 border-t border-slate-200">

                                <summary class="flex items-center justify-between gap-3 px-5 py-4 cursor-pointer list-none select-none hover:bg-slate-100 transition-colors [&::-webkit-details-marker]:hidden">

                                    <div class="flex items-center gap-2">
                                        <i class="ph ph-chat-circle-dots text-xl text-slate-600"></i>

                                        <h4 class="text-sm font-semibold text-slate-700">
                                            Discussion
                                        </h4>

                                        <span class="bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full text-xs">
                                            ${post.comments?.length || 0}
                                        </span>
                                    </div>

                                    <i class="ph ph-caret-down text-slate-500 group-open:rotate-180 transition-transform"></i>

                                </summary>

                                <div class="px-5 pb-5 space-y-4">

                                    ${
                                        post.comments?.length
                                            ? post.comments
                                                  .map(
                                                      (comment) => `
                                        <div class="flex items-start gap-3">

                                            <!-- Comment Avatar -->
                                            <div class="w-10 h-10 shrink-0 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center font-semibold text-sm">
                                                ${(comment.user?.fullName || "U").charAt(0).toUpperCase()}
                                            </div>

                                            <!-- Comment Content -->
                                            <div class="flex-1 min-w-0">

                                                <div class="bg-white border border-slate-200 rounded-xl rounded-tl-none p-4">

                                                    <div class="flex items-center gap-x-2 gap-y-1 flex-wrap mb-2">

                                                        <h5 class="text-sm font-semibold text-slate-900">
                                                            ${comment.user?.fullName || "Unknown user"}
                                                        </h5>

                                                        <span class="text-xs text-slate-400">
                                                            @${comment.user?.username || "unknown"}
                                                        </span>

                                                    </div>

                                                    <p class="text-sm text-slate-600 leading-relaxed break-words">
                                                        ${comment.body}
                                                    </p>

                                                </div>

                                                <div class="flex items-center gap-1.5 mt-2 px-1 text-xs text-slate-500">
                                                    <i class="ph ph-thumbs-up text-base"></i>
                                                    <span>${comment.likes || 0} Likes</span>
                                                </div>

                                            </div>

                                        </div>
                                    `,
                                                  )
                                                  .join("")
                                            : `
                                        <div class="flex flex-col items-center justify-center py-6 text-slate-400">
                                            <i class="ph ph-chat-circle-slash text-3xl mb-2"></i>
                                            <p class="text-sm">No comments yet.</p>
                                        </div>
                                    `
                                    }

                                </div>

                            </details>

                        </article>
                    `,
                                  )
                                  .join("")
                            : `
                        <div class="flex flex-col items-center justify-center py-10 text-slate-400">
                            <i class="ph ph-article text-4xl mb-3"></i>
                            <p class="text-sm">This user has no posts yet.</p>
                        </div>
                    `
                    }

                </div>

            </section>
        `;
    });

    parent.innerHTML =
        html ||
        `
        <div class="text-center py-16 text-slate-500">
            <i class="ph ph-users text-4xl mb-3"></i>
            <p>${emptyMessage}</p>
        </div>
    `;
}
