import React from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Target, BookOpen } from "lucide-react";
import Footer from "@/components/student-view/footer";
import banner from "../../../../public/ChatGPT Image Sep 26, 2025, 12_01_20 AM.png";
import { Link } from "react-router-dom";
export const AboutPage = () => {
    return (
        <>
            <div className="mt-20 px-6 md:px-16 lg:px-32 mb-4">
                {/* Hero Section */}
                <div className="text-center max-w-3xl mx-auto">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-4xl md:text-5xl font-extrabold text-gray-900"
                    >
                        About <span className="text-blue-600">LMS Learn</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className="mt-4 text-gray-600 text-lg"
                    >
                        Empowering learners worldwide with high-quality online courses,
                        accessible anytime, anywhere. Our mission is to make education
                        engaging, affordable, and impactful.
                    </motion.p>
                    <motion.img
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4, duration: 0.6 }}
                        //src="https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGxlYXJuaW5nfGVufDB8fDB8fHww"
                        src={banner}
                        alt="LMS Hero"
                        className="mt-8 rounded-2xl shadow-md w-full max-h-[400px] object-cover"
                    />
                </div>

                {/* Mission */}
                <div className="grid md:grid-cols-2 gap-10 mt-16 items-center">
                    <Card className="p-8 rounded-2xl shadow-md hover:shadow-lg transition">
                        <Target className="text-blue-600 w-12 h-12 mb-4" />
                        <h2 className="text-2xl font-bold mb-3">Our Mission</h2>
                        <p className="text-gray-600">
                            To provide high-quality, affordable online learning opportunities
                            for students, professionals, and lifelong learners across the globe.
                        </p>
                    </Card>
                    <img
                        src="https://media.istockphoto.com/id/1283030328/photo/silhouette-of-businessman-holding-target-board-on-the-top-of-mountain-with-over-blue-sky-and.jpg?s=2048x2048&w=is&k=20&c=FzIasn-RIm_8VlTikVjfGiPqYa4Fjqu1368a8HOkzNI="
                        alt="Mission"
                        className="rounded-2xl shadow-md w-full h-[280px] object-cover"
                    />
                </div>

                {/* Vision */}
                <div className="grid md:grid-cols-2 gap-10 mt-16 items-center">
                    <img
                        src="https://media.istockphoto.com/id/1686497935/photo/business-man-running-on-arrow-shaped-bridge-to-the-light.jpg?s=2048x2048&w=is&k=20&c=FnSK7AkQ0Xlu1ycUvyboNIumPPkV1X9glA7DTXsdbw8="
                        alt="Vision"
                        className="rounded-2xl shadow-md w-full h-[280px] object-cover"
                    />
                    <Card className="p-8 rounded-2xl shadow-md hover:shadow-lg transition">
                        <BookOpen className="text-blue-600 w-12 h-12 mb-4" />
                        <h2 className="text-2xl font-bold mb-3">Our Vision</h2>
                        <p className="text-gray-600">
                            To become the world’s most trusted platform for knowledge sharing,
                            skill-building, and career advancement.
                        </p>
                    </Card>
                </div>

                {/* Why Choose Us */}
                <div className="mt-20 text-center">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8">
                        Why Choose <span className="text-blue-600">LMS Learn?</span>
                    </h2>
                    <div className="grid md:grid-cols-3 gap-10">
                        {/* Card 1 */}
                        <Card className="p-6 rounded-2xl shadow-md hover:shadow-lg transition">
                            <Users className="text-blue-600 w-10 h-10 mb-3 mx-auto" />
                            <h3 className="text-xl font-semibold">Expert Instructors</h3>
                            <p className="text-gray-600 mt-2">
                                Learn from industry professionals with real-world experience.
                            </p>
                            <img
                                src="https://media.istockphoto.com/id/1343473005/photo/teacher-teaching-concepts-of-windmill-in-the-classroom-to-students.jpg?s=2048x2048&w=is&k=20&c=Zo6hlgQSkytNuJZhNGFry-cE83q8zzlxVRPixrb__i4="
                                alt="Instructors"
                                className="mt-4 rounded-xl w-full h-40 object-cover"
                            />
                        </Card>

                        {/* Card 2 */}
                        <Card className="p-6 rounded-2xl shadow-md hover:shadow-lg transition">
                            <BookOpen className="text-blue-600 w-10 h-10 mb-3 mx-auto" />
                            <h3 className="text-xl font-semibold">Wide Range of Courses</h3>
                            <p className="text-gray-600 mt-2">
                                From programming to personal development, we’ve got you covered.
                            </p>
                            <img
                                src="https://images.unsplash.com/photo-1508830524289-0adcbe822b40?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y291cnNlc3xlbnwwfHwwfHx8MA%3D%3D"
                                alt="Courses"
                                className="mt-4 rounded-xl w-full h-40 object-cover"
                            />
                        </Card>

                        {/* Card 3 */}
                        <Card className="p-6 rounded-2xl shadow-md hover:shadow-lg transition">
                            <Target className="text-blue-600 w-10 h-10 mb-3 mx-auto" />
                            <h3 className="text-xl font-semibold">Career Growth</h3>
                            <p className="text-gray-600 mt-2">
                                Gain the skills you need to excel in your career and achieve your
                                goals.
                            </p>
                            <img
                                src="https://media.istockphoto.com/id/2173915109/photo/skill-competency-development-concept-up-new-ability-skill-training-for-technology-evolution.jpg?s=2048x2048&w=is&k=20&c=EntBZe7FHA2R7aGAA8OlfMgN7aoLf95MwU3ZOTk0iIU="
                                alt="Career"
                                className="mt-4 rounded-xl w-full h-40 object-cover"
                            />
                        </Card>
                    </div>
                </div>

                {/* Call to Action */}
                <div className="mt-20 text-center">
                    <h2 className="text-3xl font-bold text-gray-900">
                        Ready to Start Learning?
                    </h2>
                    <p className="mt-3 text-gray-600">
                        Explore our wide range of courses and take your skills to the next
                        level.
                    </p>
                    <Link to="/courses"> <Button className="mt-6 px-8 py-3 text-lg rounded-full shadow-md bg-blue-600 text-white">
                        Explore Courses
                    </Button></Link>
                </div>
            </div>

            {/* Footer */}
            <Footer />
        </>
    );
};
