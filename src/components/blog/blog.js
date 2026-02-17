import React, { useContext, useState } from 'react';
import { HiArrowRight } from "react-icons/hi";
import { ThemeContext } from '../../contexts/theme-context';
import styles from '../../styles/blog.module.css';
import SingleBlog from './blog-card/blog-card';


function Blog({ blogs }) {

    const { theme } = useContext(ThemeContext);
    const [blogCount, setBlogCount] = useState(3);
    const [isShowMore, setIsShowMore] = useState(false);

    const handleViewMore = () => {
        if (isShowMore) {
            setBlogCount(3);
            setIsShowMore(false);
        } else {
            setBlogCount(blogs.length);
            setIsShowMore(true);
        }
    }

    return (
        <>
            {blogs.length > 0 && (
                <div
                    className={styles.blog}
                    id="blog"
                    style={{ backgroundColor: theme.secondary }}>
                    <div className={styles.blogHeader}>
                        <h1 style={{ color: theme.primary }}>Blog</h1>
                    </div>
                    <div className={styles.blogBody}>
                        <div className={styles.blogBodyContainer}>
                            {blogs.slice(0, blogCount).reverse().map(blog => (
                                <SingleBlog
                                    theme={theme}
                                    title={blog.title}
                                    desc={blog.description}
                                    date={blog.published_at}
                                    image={blog.cover_image}
                                    url={blog.canonical_url}
                                    key={blog.id}
                                    id={blog.id}
                                />
                            ))}
                        </div>

                        {blogs.length > 3 && (
                            <div className={styles.blogViewAll}>
                                <div onClick={handleViewMore}
                                    className="text-[#15202B] bg-[#8B98A5] 
                                    hover:bg-[#1D9BF0] transition-colors inline-flex items-center justify-center px-4 py-2 font-medium rounded cursor-pointer">
                                    {isShowMore ? "View Less" : "View More"}
                                    <HiArrowRight
                                        className={`text-[#8B98A5] bg-[#15202B] 
                                        w-[40px] h-[40px] p-2 text-base 
                                        rounded-[50%] ml-2 transition-colors ${isShowMore ? "rotate-180" : ""}`} />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </>
    )
}

export default Blog
