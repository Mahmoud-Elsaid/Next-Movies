



import comments from "@/data/comments";


export async function GET(request, { params }) {
    const { commentId } = await params;
    const comment = comments.find(c => c.id === parseInt(commentId));
    if (comment) {
        console.log("wlew",comment);
        return new Response(JSON.stringify(comment), { status: 200 });
    } else {
        return new Response(JSON.stringify({ message: "Comment not found" }), { status: 404 });
    }
};


export async function DELETE(request, { params }) {
    const { commentId } = await params;
    const index = comments.findIndex(c => c.id === parseInt(commentId));

    comments.splice(index , 1);
    return new Response(JSON.stringify(comments), { status: 200 });
}



export async function PUT(request, { params }) {
  const { commentId } = await params; 
  const body = await request.json();
  const { name, comment } = body;

  const index = comments.findIndex((c) => c.id === parseInt(commentId));

  if (index !== -1) {
    comments[index] = { ...comments[index], name, comment };
    return new Response(JSON.stringify(comments), { status: 200 });
  } else {
    return new Response(JSON.stringify({ message: "Comment not found" }), { status: 404 });
  }
}


