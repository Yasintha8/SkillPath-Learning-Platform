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

const CourseEnrollCard = () => {
    return (
        <div>CourseEnrollCard</div>
    )
}

export default CourseEnrollCard