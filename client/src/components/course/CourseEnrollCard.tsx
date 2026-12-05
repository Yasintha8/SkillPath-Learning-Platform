import { PlayIcon } from "lucide-react";

export interface Lecture {
    _id: string;
    title: string;
    videoUrl: string;
    duration?: string;
    freePreview?: boolean;
}

export interface CourseDetailData {
    _id: string;
    title: string;
    description: string;
    category: string;
    level: string;
    price: number;
    thumbnail: string;
    instructorName: string;
    lectures: Lecture[];
    enrolledStudents: string[];
}

interface CourseEnrollCardProps {
    course: CourseDetailData;
    isEnrolled: boolean;
    enrolling: boolean;
    onEnroll: () => void;
    onPreview: (video: { title: string; url: string }) => void;
}

const CourseEnrollCard = ({ course, isEnrolled, enrolling, onEnroll, onPreview }: CourseEnrollCardProps) => {

    const hasFreePreview = course.lectures?.some((l) => l.freePreview);

    return (
        <div className="bg-white rounded-xl border border-zinc-200">
            <div className="relative aspect-video rounded-t-lg overflow-hidden bg-secondary/5 group">
                <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" />
                {hasFreePreview && (
                    <button className="video-overlay-btn" title="Watch Free Preview"

                        onClick={() => {
                            const firstPreview = course.lectures.find((l) => l.freePreview);
                            if (firstPreview) {
                                onPreview({ title: firstPreview.title, url: firstPreview.videoUrl })
                            }
                        }}>
                        <div className="play-circle">
                            <PlayIcon className="size-4 fill-primary text-primary" />
                        </div>
                    </button>
                )}
            </div>

            <div>

            </div>
        </div>
    )
}

export default CourseEnrollCard