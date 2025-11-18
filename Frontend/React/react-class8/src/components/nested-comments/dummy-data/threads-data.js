const threads = [
    {
        id: 1,
        text: "Thread 1",
        user: {
            id: 1, 
            name: "User1",
            imgUrl: "https://via.placeholder.com/50"
        },
        comments: [
            {
                id: 1,
                commenter: "User1",
                text: "Comment 1",
                replies: [
                    { 
                        id: 1, 
                        text: "Reply 1" 
                    },
                    { 
                        id: 2, 
                        text: "Reply 2" 
                    }
                ],
                createdAt: "2024-10-01T10:00:00Z"
            },
            {
                id: 2,
                commenter: "User2",
                text: "Comment 2",
                createdAt: "2024-10-01T10:00:00Z",
                replies: []
            }
        ],
        createdAt: "2024-10-01T10:00:00Z"
    },
    {
        id: 2,
        text: "Thread 2",
        user: {
            id: 2, 
            name: "User2",
            imgUrl: "https://via.placeholder.com/50"
        },
        comments: [],
        createdAt: "2024-10-01T10:00:00Z"
    },
    {
        id: 3,
        text: "Thread 3",
        user: {
            id: 3, 
            name: "User3",
            imgUrl: "https://via.placeholder.com/50"
        },
        comments: [
            {
                id: 1,
                commenter: "User1",
                text: "Comment 1",
                createdAt: "2024-10-01T10:00:00Z",
                replies: [
                    { 
                        id: 1, 
                        text: "Reply 1" 
                    },
                    { 
                        id: 2, 
                        text: "Reply 2" 
                    }
                ]
            }
        ],
        createdAt: "2024-10-01T10:00:00Z"
    }

];

export { threads };
