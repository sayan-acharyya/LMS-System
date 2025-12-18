import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { courseCurriculumInitialFormData, courseLandingInitialFormData } from "@/config";
import { InstructorContext } from "@/context/instructor-context";
import { Edit, Trash2 } from "lucide-react";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";

function InstructorCourses({ listOfCourses }) {
    const navigate = useNavigate();

    const {
        setCurrentEditedCourseId,
        setCourseLandingFormData,
        setCourseCurriculumFormData,
    } = useContext(InstructorContext);


    return (
        <Card className="bg-white border border-gray-200 shadow-sm">
            {/* Header */}
            <CardHeader className="flex justify-between items-center">
                <CardTitle className="text-2xl font-bold text-gray-800">
                    All Courses
                </CardTitle>
                <Button
                    onClick={() => {
                        setCurrentEditedCourseId(null);
                        setCourseLandingFormData(courseLandingInitialFormData);
                        setCourseCurriculumFormData(courseCurriculumInitialFormData);
                        navigate("/instructor/create-new-course");
                    }}
                    className="bg-blue-600 px-5 py-2 text-white rounded-lg hover:bg-blue-800 transition"
                >
                    Create New Course
                </Button>
            </CardHeader>

            {/* Table */}
            <CardContent>
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader >
                            <TableRow className="bg-gray-100">
                                <TableHead className="font-semibold text-gray-700  ">
                                    Course
                                </TableHead>
                                <TableHead className="font-semibold text-gray-700  ">
                                    Students
                                </TableHead>
                                <TableHead className="font-semibold text-gray-700">
                                    Price
                                </TableHead>
                                <TableHead className="font-semibold text-gray-700">
                                    Revenue
                                </TableHead>
                                <TableHead className="text-right font-semibold text-gray-700">
                                    Actions
                                </TableHead>
                            </TableRow>
                        </TableHeader>

                        <TableBody>
                            {listOfCourses && listOfCourses.length > 0 ? (
                                listOfCourses.map((course) => (
                                    <TableRow
                                        key={course?._id}
                                        className="hover:bg-gray-50 transition"
                                    >
                                        <TableCell className="font-medium text-gray-800">
                                            {course?.title}
                                        </TableCell>
                                        <TableCell className="text-gray-600">
                                            {course?.students?.length || 0}
                                        </TableCell>
                                        <TableCell className="text-gray-600">
                                            ${course?.pricing}
                                        </TableCell>
                                        <TableCell className="text-gray-600  ">
                                            ${course?.students?.length * course?.pricing}
                                        </TableCell>
                                        <TableCell className="text-right flex justify-end gap-4">
                                            {/* Edit Icon */}
                                            <Edit
                                                onClick={() => {
                                                    navigate(`/instructor/edit-course/${course?._id}`);
                                                }}
                                                size={24}
                                                className="cursor-pointer text-blue-600 hover:text-blue-800 transition"

                                            />

                                            {/* Delete Icon */}
                                            <Trash2
                                                size={24}
                                                className="cursor-pointer text-gray-500 hover:text-red-600 transition"

                                            />
                                        </TableCell>


                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell
                                        colSpan={5}
                                        className="text-center text-gray-500 py-6"
                                    >
                                        No courses found
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    );
}

export default InstructorCourses;
