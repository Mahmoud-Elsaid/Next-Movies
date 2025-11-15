


import comments from "@/data/comments";


export function GET(request) {
    return new Response(JSON.stringify(comments),{status:200} )
    };
    


export async function POST(request) {
    const {name, comment} = await request.json();
    const newComment = {
        id: comments.length + 1,
        name,
        comment,
        date: new Date().toISOString().split('T')[0],
    };
    comments.push(newComment);
    return new Response(JSON.stringify(comments), { status: 200 });
}