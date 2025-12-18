import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { InstructorContext } from "@/context/instructor-context";
import { Upload } from "lucide-react";
import { useContext, useRef } from "react";

import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { courseCurriculumInitialFormData } from "@/config";
import { mediaBulkUploadService, mediaDeleteService, mediaUploadService } from "@/services";
import MediaProgressbar from "@/components/media-progress-bar";
import VideoPlayer from "@/components/video-player";

function CourseCurriculum() {
    const { courseCurriculumFormData,
        setCourseCurriculumFormData,
        mediaUploadProgress,
        setMediaUploadProgress,
        mediaUploadProgressPercentage,
        setMediaUploadProgressPercentage, } =
        useContext(InstructorContext);

    const bulkUploadInputRef = useRef(null);

    function handleNewLecture() {
        setCourseCurriculumFormData([
            ...courseCurriculumFormData,
            {
                ...courseCurriculumInitialFormData[0],
            },
        ]);
    }

    function handleCourseTitleChange(event, currentIndex) {
        let cpyCourseCurriculumFormData = [...courseCurriculumFormData];
        cpyCourseCurriculumFormData[currentIndex] = {
            ...cpyCourseCurriculumFormData[currentIndex],
            title: event.target.value,
        };

        setCourseCurriculumFormData(cpyCourseCurriculumFormData);
    }

    function handleFreePreviewChange(currentValue, currentIndex) {
        let cpyCourseCurriculumFormData = [...courseCurriculumFormData];
        cpyCourseCurriculumFormData[currentIndex] = {
            ...cpyCourseCurriculumFormData[currentIndex],
            freePreview: currentValue,
        };

        setCourseCurriculumFormData(cpyCourseCurriculumFormData);
    }

    async function handleSingleLectureUpload(event, currentIndex) {

        const selectedFile = event.target.files[0];

        if (selectedFile) {
            const videoFormData = new FormData();
            videoFormData.append("file", selectedFile);

            try {
                setMediaUploadProgress(true);
                const response = await mediaUploadService(
                    videoFormData,
                    setMediaUploadProgressPercentage
                );
                console.log(response);

                if (response.success) {
                    let cpyCourseCurriculumFormData = [...courseCurriculumFormData];
                    cpyCourseCurriculumFormData[currentIndex] = {
                        ...cpyCourseCurriculumFormData[currentIndex],
                        videoUrl: response?.data?.url,
                        public_id: response?.data?.public_id,
                    };
                    setCourseCurriculumFormData(cpyCourseCurriculumFormData);
                    setMediaUploadProgress(false);
                }
            } catch (error) {
                console.log(error);
            }
        }
    }

    function isCourseCurriculumFormDataValid() {
        return courseCurriculumFormData.every((item) => {
            return (
                item &&
                typeof item === "object" &&
                item.title.trim() !== "" &&
                item.videoUrl.trim() !== ""
            );
        });
    }

    async function handleReplaceVideo(currentIndex) {
        let cpyCourseCurriculumFormData = [...courseCurriculumFormData];
        const getCurrentVideoPublicId =
            cpyCourseCurriculumFormData[currentIndex].public_id;

        const deleteCurrentMediaResponse = await mediaDeleteService(
            getCurrentVideoPublicId
        );

        if (deleteCurrentMediaResponse?.success) {
            cpyCourseCurriculumFormData[currentIndex] = {
                ...cpyCourseCurriculumFormData[currentIndex],
                videoUrl: "",
                public_id: "",
            };

            setCourseCurriculumFormData(cpyCourseCurriculumFormData);
        }
    }

    async function handleDeleteLecture(currentIndex) {
        let cpyCourseCurriculumFormData = [...courseCurriculumFormData];
        const getCurrentSelectedVideoPublicId =
            cpyCourseCurriculumFormData[currentIndex].public_id;

        const response = await mediaDeleteService(getCurrentSelectedVideoPublicId);

        if (response?.success) {
            cpyCourseCurriculumFormData = cpyCourseCurriculumFormData.filter(
                (_, index) => index !== currentIndex
            );

            setCourseCurriculumFormData(cpyCourseCurriculumFormData);
        }
    }

    function handleOpenBulkUploadDialog() {
        bulkUploadInputRef.current?.click();
    }

    function areAllCourseCurriculumFormDataObjectsEmpty(arr) {
        return arr.every((obj) => {
            return Object.entries(obj).every(([key, value]) => {
                if (typeof value === "boolean") {
                    return true;
                }
                return value === "";
            });
        });
    }

    async function handleMediaBulkUpload(event) {
        const selectedFiles = Array.from(event.target.files);
        const bulkFormData = new FormData();

        selectedFiles.forEach((fileItem) => bulkFormData.append("files", fileItem));

        try {
            setMediaUploadProgress(true);
            const response = await mediaBulkUploadService(
                bulkFormData,
                setMediaUploadProgressPercentage
            );

            console.log(response, "bulk");
            if (response?.success) {
                let cpyCourseCurriculumFormdata =
                    areAllCourseCurriculumFormDataObjectsEmpty(courseCurriculumFormData)
                        ? []
                        : [...courseCurriculumFormData];

                cpyCourseCurriculumFormdata = [
                    ...cpyCourseCurriculumFormdata,
                    ...response?.data.map((item, index) => ({
                        videoUrl: item?.url,
                        public_id: item?.public_id,
                        title: `Lecture ${cpyCourseCurriculumFormdata.length + (index + 1)
                            }`,
                        freePreview: false,
                    })),
                ];
                setCourseCurriculumFormData(cpyCourseCurriculumFormdata);
                setMediaUploadProgress(false);
            }
        } catch (e) {
            console.log(e);
        }
    }

    return (
        <Card className="border-gray-200 shadow-sm">
            <CardHeader className="flex flex-row justify-between items-center">
                <CardTitle className="text-lg font-semibold">Create Course Curriculum</CardTitle>
                <div>
                    <Input
                        type="file"
                        ref={bulkUploadInputRef}
                        accept="video/*"
                        multiple
                        className="hidden"
                        id="bulk-media-upload"
                        onChange={handleMediaBulkUpload}
                    />
                    <Button
                        as="label"
                        htmlFor="bulk-media-upload"
                        variant="outline"
                        className="cursor-pointer"
                        onClick={handleOpenBulkUploadDialog}
                    >
                        <Upload className="w-4 h-5 mr-2" />
                        Bulk Upload
                    </Button>
                </div>
            </CardHeader>

            <CardContent className="space-y-6">
                <Button
                    disabled={!isCourseCurriculumFormDataValid() || mediaUploadProgress}
                    onClick={handleNewLecture}
                    className="bg-blue-600 text-white hover:bg-blue-700 font-medium">
                    Add Lecture
                </Button>
                {mediaUploadProgress ? (
                    <MediaProgressbar
                        isMediaUploading={mediaUploadProgress}
                        progress={mediaUploadProgressPercentage}
                    />
                ) : null}
                <div className="space-y-4">
                    {courseCurriculumFormData.map((curriculumItem, index) => (
                        <div
                            key={index}
                            className="border border-gray-200 p-5 rounded-lg shadow-sm hover:shadow-md transition-shadow"
                        >
                            <div className="flex flex-col md:flex-row md:items-center md:gap-6">
                                <h3 className="font-semibold text-sm md:text-base w-full md:w-auto">
                                    Lecture {index + 1}
                                </h3>

                                <Input
                                    name={`title-${index + 1}`}
                                    placeholder="Enter lecture title"
                                    className="flex-1 max-w-md"
                                    onChange={(event) => handleCourseTitleChange(event, index)}
                                    value={courseCurriculumFormData[index]?.title}
                                />

                                <div className="flex items-center space-x-2 mt-2 md:mt-0">
                                    <Checkbox
                                        onCheckedChange={(value) =>
                                            handleFreePreviewChange(value, index)
                                        }
                                        checked={courseCurriculumFormData[index]?.freePreview}
                                        id={`freePreview-${index + 1}`}
                                    />
                                    <Label htmlFor={`freePreview-${index}`}>Free Preview</Label>
                                </div>
                            </div>

                            <div className="mt-4">
                                {courseCurriculumFormData[index]?.videoUrl ? (
                                    <div className="flex gap-3">
                                        <VideoPlayer
                                            url={courseCurriculumFormData[index]?.videoUrl}
                                            width="450px"
                                            height="200px"
                                        />
                                        <Button
                                            className={"bg-black text-white"}
                                            onClick={() => handleReplaceVideo(index)}
                                        >
                                            Replace Video
                                        </Button>
                                        <Button
                                            onClick={() => handleDeleteLecture(index)}
                                            className="bg-red-700 text-gray-900"
                                        >
                                            Delete Lecture
                                        </Button>
                                    </div>
                                ) : (
                                    <Input
                                        type="file"
                                        accept="video/*"
                                        onChange={(event) =>
                                            handleSingleLectureUpload(event, index)
                                        }
                                        className="mb-4"
                                    />
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}

export default CourseCurriculum;
