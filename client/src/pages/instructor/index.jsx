import InstructorCourses from "@/components/instructor-view/courses";
import InstructorDashboard from "@/components/instructor-view/dashboard";
import { Button } from "@/components/ui/button";
import { BarChart, Book, GraduationCap, LogOut, MessageSquare, UserCog } from "lucide-react";
import { useContext, useEffect, useState } from "react";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import AddAdmin from "@/components/instructor-view/AddnewAdmin";
import { AuthContext } from "@/context/auth-context";
import { toast } from "sonner";
import { InstructorContext } from "@/context/instructor-context";
import { fetchInstructorCourseListService } from "@/services";
import MessagesPage from "@/components/instructor-view/messages";




function InstructorDashboardpage() {

    const [activeTab, setActiveTab] = useState("dashboard");
    const { resetCredentials } = useContext(AuthContext);
    const { instructorCoursesList, setInstructorCoursesList } =
        useContext(InstructorContext);

    async function fetchAllCourses() {
        const response = await fetchInstructorCourseListService();
        if (response?.success) setInstructorCoursesList(response?.data);
    }

    useEffect(() => {
        fetchAllCourses();
    }, []);

    console.log(instructorCoursesList, "instructorCoursesList");


    function handleLogout() {
        resetCredentials();
        sessionStorage.clear();
        toast.success("Logout Successfully")
    }

    const menuItems = [
        {
            icon: BarChart,
            label: "Dashboard",
            value: "dashboard",
            component: <InstructorDashboard listOfCourses={instructorCoursesList} />,
        },
        {
            icon: Book,
            label: "Courses",
            value: "courses",
            component: <InstructorCourses listOfCourses={instructorCoursesList} />,
        },
        {
            icon: UserCog,
            label: "Add New Admin",
            value: "add_new_admin",
            component: <AddAdmin />
        },
        {
            icon: MessageSquare,
            label: "Messages",
            value: "messages",
            component: <MessagesPage />, // 👈 new page
        },
        {
            icon: LogOut,
            label: "Logout",
            value: "logout",
            component: null,
        },

    ];


    return (
        // Page wrapper with light gradient background
        <div className="flex h-full min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
            {/* Sidebar */}
            <aside className="w-64 bg-white shadow-lg hidden md:block">
                <div className="p-6">
                    {/* Sidebar Title */}
                    <div className="flex items-center justify-center mb-6">
                        <GraduationCap className="h-8 w-8 mr-3  " />
                        <span className="font-extrabold text-xl  ">LMS LEARN</span>
                    </div>

                    {/* Sidebar Menu */}
                    <nav className="space-y-2">
                        {menuItems.map((menuItem) => (
                            <Button
                                key={menuItem.value}
                                // Active tab gets a solid indigo background
                                // Inactive tabs are transparent with hover effect
                                className={`w-full justify-start rounded-lg transition-all ${activeTab === menuItem.value
                                    ? "bg-indigo-600 text-white hover:bg-indigo-700"
                                    : "bg-transparent hover:bg-indigo-100 text-gray-700"
                                    }`}
                                variant="ghost"
                                // Logout runs handleLogout, others just change activeTab
                                onClick={
                                    menuItem.value === "logout"
                                        ? handleLogout
                                        : () => setActiveTab(menuItem.value)
                                }
                            >
                                {/* Icon + Label */}
                                <menuItem.icon className="mr-3 h-5 w-5" />
                                {menuItem.label}
                            </Button>
                        ))}
                    </nav>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 p-8 overflow-y-auto">
                <div className="max-w-7xl mx-auto">
                    {/* Heading changes based on active tab */}
                    <h1 className="text-3xl font-bold text-gray-800 mb-8">
                        {menuItems.find((item) => item.value === activeTab)?.label}
                    </h1>

                    {/* Tabs logic: Render content only for the active tab */}
                    <Tabs value={activeTab} onValueChange={setActiveTab}>
                        {menuItems.map((menuItem) => (
                            <TabsContent key={menuItem.value} value={menuItem.value}>
                                {menuItem.component !== null ? menuItem.component : null}
                            </TabsContent>
                        ))}
                    </Tabs>
                </div>
            </main>
        </div>
    );
}

export default InstructorDashboardpage;