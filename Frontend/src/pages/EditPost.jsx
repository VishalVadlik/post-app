import React, { useState } from 'react'
import '../styles/EditPost.css'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { ToastContainer, toast, Bounce } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';



const EditPost = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    console.log(id);
    const [loading, setLoading] = useState(false);


    const [caption, setCaption] = useState("");
    const [image, setImage] = useState(null);

    const handleUpdate = async (e) => {
        e.preventDefault();
        setLoading(true);
        // console.log("Update Button click");
        // console.log("id",id);
        // console.log("caption",caption);
        // console.log("image",image);
        const formData = new FormData();

        formData.append("caption", caption);
        formData.append("image", image);
        await axios.patch(`https://post-app-ilp0.onrender.com/post/${id}`, formData)
            .then((res) => {
                toast.success('🎉 Post Updated Successfully!', {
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
                    navigate("/feed")
                }, 2000);

            }).catch((err) => {
                console.log(err)
                alert("Error updating post");
            }).finally(() => {
                setLoading(false);
            })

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
            <div className="container">

                <div className='edit-post'>
                    <h1>Update Post</h1>

                    <form onSubmit={handleUpdate}>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => setImage(e.target.files[0])}
                        />
                        <input
                            type="text"
                            placeholder="Enter your caption"
                            value={caption}
                            onChange={(e) => setCaption(e.target.value)}
                        />

                        {loading && (
                            <p>⏳ updating post , please wait...</p>
                        )}

                        <button type="submit" disabled={loading}>
                                Update
                        </button>

                    </form>
                </div>
            </div>
        </>
    )
}

export default EditPost

