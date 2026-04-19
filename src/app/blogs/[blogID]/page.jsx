import React from 'react';

const blogs = [
    {
        id: 1,
        title: "Getting Started with React in 2026",
        author: "Ayan Banerjee",
        category: "Web Development",
        date: "2026-04-10",
        readTime: "5 min",
        coverImage: "https://picsum.photos/seed/react/600/400",
        content: "React is still one of the most popular libraries for building user interfaces. In this blog, we explore the basics, component structure, and why it still matters today."
    },
    {
        id: 2,
        title: "Why Consistency Beats Motivation",
        author: "Rohit Sen",
        category: "Self Improvement",
        date: "2026-04-08",
        readTime: "4 min",
        coverImage: "https://picsum.photos/seed/consistency/600/400",
        content: "Motivation fades. Discipline stays. This post breaks down how small daily actions can outperform bursts of motivation over time."
    },
    {
        id: 3,
        title: "Understanding JavaScript Closures Simply",
        author: "Neha Das",
        category: "Programming",
        date: "2026-04-05",
        readTime: "6 min",
        coverImage: "https://picsum.photos/seed/js/600/400",
        content: "Closures can feel confusing at first. This guide explains them with simple examples so you actually understand how they work in real projects."
    },
    {
        id: 4,
        title: "Morning Routine That Actually Works",
        author: "Arjun Paul",
        category: "Lifestyle",
        date: "2026-04-02",
        readTime: "3 min",
        coverImage: "https://picsum.photos/seed/morning/600/400",
        content: "No complicated rituals. Just a practical morning routine that helps you stay focused and productive without burnout."
    },
    {
        id: 5,
        title: "Building a MERN Stack Project from Scratch",
        author: "Sourav Ghosh",
        category: "Full Stack",
        date: "2026-03-30",
        readTime: "8 min",
        coverImage: "https://picsum.photos/seed/mern/600/400",
        content: "A step by step breakdown of building a full stack app using MongoDB, Express, React, and Node.js."
    }
];


const BlogsDetailsPage = async ({ params }) => {
    const { blogID } = await params

    const blog = blogs.find((blog) => blog.id === parseInt(blogID))
    console.log('Show me params', blog);

    return (
        <div>
            
            {
                blog ? (
                    <div className="flex justify-center items-center min-h-[60vh] my-20">
                        <div className="card w-96 bg-base-100 shadow-xl border border-green-200">
                            <figure>
                                <img
                                    src={blog.coverImage}
                                    alt={blog.title}
                                    className="h-52 w-full object-cover"
                                />
                            </figure>

                            <div className="card-body">
                                <h2 className="card-title text-green-600">{blog.title}</h2>
                                <p className="text-sm text-gray-500">
                                    {blog.author} • {blog.date} • {blog.readTime}
                                </p>
                                <p className="text-gray-700">{blog.content}</p>

                                <div className="card-actions justify-end">
                                    <button className="btn btn-success btn-sm">Read More</button>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="flex justify-center items-center min-h-[60vh]">
                        <div className="bg-green-50 border border-green-200 p-6 rounded-xl shadow text-center">
                            <h4 className="text-2xl font-semibold text-green-600">
                                Blog details are coming soon
                            </h4>
                        </div>
                    </div>
                )
            }
        </div>
    );
};

export default BlogsDetailsPage;