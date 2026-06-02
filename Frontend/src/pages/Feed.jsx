import React, { useEffect, useState } from 'react';
import axios from "axios";
import { Link } from 'react-router-dom'
import { ToastContainer, toast, Bounce } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';





const Feed = () => {
   
    const [posts, setPosts] = useState([
        // {
        //     _id: "1",
        //     image: "https://ik.imagekit.io/nypbhqf2j/image_vrvVo1ZKK.jpg",
        //     caption: "Vishal Photo"
        // }
    ]);
    const fetchPosts = () => {
        axios.get("https://post-app-ilp0.onrender.com/posts")
            .then((res) => {
                // console.log(res.data)
                setPosts(res.data.post)

            })
    }
    useEffect(() => {

        fetchPosts();

    }, []);
    const handelDelete = async (id) => {

        const confirmDelete = confirm(
            "You want delete this post?"
        )

        if (!confirmDelete) {
            return
        }
        try {
   
            await axios.delete(
                `https://post-app-ilp0.onrender.com/post/${id}`

            )
            toast.success('✅ Post Deleted Successfully!', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
                transition: Bounce,
            });
            setTimeout(() => {
                fetchPosts()
            }, [2000])

        } catch (err) {
            console.log(err)
            alert("Error deleting post")

        }
    }
    return (
        <>

            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="dark"
                transition={Bounce}
            />
            <div className="btn">
                <Link to="/"><button>
                    ←Create-Post
                </button></Link>
            </div>


            <div className="post-feed">



                <h1>Feed</h1>

                {posts.map((post) => (
                    <div key={post._id}>


                        <img src={post.image} alt="image" width="200px" />

                        <p>{post.caption}</p>
                        <div className="btns">
                            <Link to={`/edit-post/${post._id}`}>
                                <button className="edit-btn">Edit</button>
                            </Link>
                            <button
                                className="delete-btn"
                                type="button"
                                onClick={() => handelDelete(post._id)}
                            >
                                Delete
                            </button>
                        </div>

                    </div>

                ))
                }

            </div >




        </>
    )

}

export default Feed
