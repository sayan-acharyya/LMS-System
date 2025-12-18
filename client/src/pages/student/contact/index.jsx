import { useState } from "react";
import axios from "axios";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { AlertCircle, CheckCircle2 } from "lucide-react";

const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const [loading, setLoading] = useState(false);
    const [feedback, setFeedback] = useState({ type: "", msg: "" });

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setFeedback({ type: "", msg: "" });

        try {
            const res = await axios.post("http://localhost:5000/api/messages", formData);

            if (res.data.success) {
                setFeedback({ type: "success", msg: "Message sent successfully ✅" });
                setFormData({ name: "", email: "", subject: "", message: "" });
            }
        } catch (error) {
            setFeedback({
                type: "error",
                msg: error.response?.data?.message || "Something went wrong ❌",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="py-12 px-4 lg:px-8 flex justify-center">
            <Card className="w-full max-w-lg shadow-lg">
                <CardHeader>
                    <CardTitle className="text-2xl font-bold text-center">Contact Us</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <Label htmlFor="name" className={"m-2"}>Name</Label>
                            <Input
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your name"
                                required
                            />
                        </div>

                        <div>
                            <Label htmlFor="email" className={"m-2"}>Email</Label>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter your email"
                                required
                            />
                        </div>

                        <div>
                            <Label htmlFor="subject" className={"m-2"}>Subject</Label>
                            <Input
                                id="subject"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                placeholder="Enter subject"
                                required
                            />
                        </div>

                        <div>
                            <Label htmlFor="message" className={"m-2"}>Message</Label>
                            <Textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Type your message here..."
                                required
                            />
                        </div>

                        <Button type="submit" className="w-full bg-blue-600 text-white" disabled={loading}>
                            {loading ? "Sending..." : "Send Message"}
                        </Button>
                    </form>

                    {feedback.msg && (
                        <div
                            className={`mt-4 flex items-center gap-2 p-3 rounded-lg ${feedback.type === "success"
                                    ? "bg-green-100 text-green-700"
                                    : "bg-red-100 text-red-700"
                                }`}
                        >
                            {feedback.type === "success" ? (
                                <CheckCircle2 size={20} />
                            ) : (
                                <AlertCircle size={20} />
                            )}
                            <span>{feedback.msg}</span>
                        </div>
                    )}
                </CardContent>
            </Card>
        </section>
    );
};

export default Contact;




//Contact