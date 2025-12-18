import { Button } from "@/components/ui/button";
import { AuthContext } from "@/context/auth-context";
import { useContext, useEffect } from "react";
import { courseCategories } from "@/config";
import banner from "../../../../public/ChatGPT Image Sep 26, 2025, 12_12_20 AM.png";



import { useNavigate } from "react-router-dom";
import Footer from "@/components/student-view/footer";
import { StudentContext } from "@/context/student-context";
import { fetchStudentViewCourseListService } from "@/services";



function StudentHomePage() {
    const { auth } = useContext(AuthContext);
    const navigate = useNavigate();
    const { studentViewCoursesList, setStudentViewCoursesList } = useContext(StudentContext);

    async function fetchAllStudentViewCourses() {
        const response = await fetchStudentViewCourseListService();
        if (response?.success) setStudentViewCoursesList(response?.data);


    }


    function handleNavigateToCoursesPage(getCurrentId) {
        console.log(getCurrentId);
        sessionStorage.removeItem("filters");
        const currentFilter = {
            category: [getCurrentId],
        };

        sessionStorage.setItem("filters", JSON.stringify(currentFilter));


        navigate("/courses");
         
    }

    async function handleCourseNavigate(getCurrentCourseId) {
        // const response = await checkCoursePurchaseInfoService(
        //     getCurrentCourseId,
        //     auth?.user?._id
        // );

        // if (response?.success) {
        //     if (response?.data) {
        //         navigate(`/course-progress/${getCurrentCourseId}`);
        //     } else {
        //         navigate(`/course/details/${getCurrentCourseId}`);
        //     }
        // }
        navigate(`/course/details/${getCurrentCourseId}`);
        window.location.reload();
    }


    useEffect(() => {
        fetchAllStudentViewCourses();
    }, []);

    return (
        <div className="min-h-screen bg-white">
            <section className="flex flex-col lg:flex-row items-center justify-between py-8 px-4 lg:px-8">
                <div className="lg:w-1/2 lg:pr-12">
                    <h1 className="text-4xl font-bold mb-4">Learning thet gets you</h1>
                    <p className="text-xl">
                        Skills for your present and your future. Get Started with Us
                    </p>
                </div>
                <div className="lg:w-[80%] mb-8 lg:mb-0">
                    <img
                        src={banner}
                        width={600}
                        height={400}
                        className="w-full h-[480px] rounded-lg shadow-lg"
                    />
                </div>
            </section>
            <section className="py-8 px-4 lg:px-8 bg-gray-100  mx-5 my-5">
                <h2 className="text-2xl font-bold mb-6">Course Categories</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {courseCategories.map((categoryItem) => (
                        <Button
                            className="justify-start border-gray-300 bg-gray-50 "
                            variant="outline"
                            key={categoryItem.id}
                            onClick={() => handleNavigateToCoursesPage(categoryItem.id)}
                        >
                            {categoryItem.label}
                        </Button>
                    ))}
                </div>
            </section>

            <section className="py-12 px-4 lg:px-8">
                <h2 className="text-3xl font-bold mb-8 text-gray-800">Featured Courses</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {studentViewCoursesList && studentViewCoursesList.length > 0 ? (
                        studentViewCoursesList.map((courseItem) => (
                            <div
                                key={courseItem?._id}
                                // onClick={() => handleCourseNavigate(courseItem?._id)}
                                className="bg-white border rounded-2xl shadow-md overflow-hidden transition-transform transform hover:-translate-y-2 hover:shadow-xl cursor-pointer flex flex-col"
                            >
                                {/* Course Thumbnail */}
                                <img
                                    src={courseItem?.image}
                                    alt={courseItem?.title}
                                    className="w-full h-44 object-cover"
                                />

                                {/* Card Content */}
                                <div className="p-5 flex flex-col flex-grow">
                                    <h3 className="text-lg font-semibold mb-2 line-clamp-2">
                                        {courseItem?.title}
                                    </h3>
                                    <p className="text-sm text-gray-500 mb-4">
                                        By {courseItem?.instructorName}
                                    </p>

                                    {/* Price + CTA */}
                                    <div className="mt-auto flex items-center justify-between">
                                        <span className="text-xl font-bold text-indigo-600">
                                            ${courseItem?.pricing}
                                        </span>
                                        <button
                                            onClick={() => handleCourseNavigate(courseItem?._id)}
                                            className="px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-medium text-sm hover:opacity-90 transition">
                                            View
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <h1 className="col-span-full text-center text-gray-500">
                            No Courses Found
                        </h1>
                    )}
                </div>
            </section>

            <Footer />
        </div>
    );
}

export default StudentHomePage;
