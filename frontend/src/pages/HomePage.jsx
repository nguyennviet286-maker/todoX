import React , {useEffect ,useState} from "react";
import AddTask from '@/components/AddTask';
import DateTimeFilter from '@/components/DataTimeFilter';
import Header from '@/components/Header';
import StatsAndFilters from '@/components/StatsAndFilters';
import TaskList from '@/components/TaskList';
import TaskListPagination from '@/components/TaskListPagination';
import Footer from '@/components/Footer';
import {toast} from "sonner";
import api from "@/lib/axios";
import { visibleTaskLimit } from "@/lib/data";
const HomePage = () =>{
    
    const [TaskBuffer, setTaskBuffer]= useState([]);
    const [activeTaskCount , setActiveTaskCount] = useState(0);
    const [completeTaskCount, setCompleteTaskCount] = useState(0);
    const [filter , setFilter] = useState("all");
    const [dateQuery, setDateQuery] = useState('today');
    const [page, setPage] = useState(1);
    useEffect(() =>{
        fetchTasks();
    }, [dateQuery]);
    
    useEffect(() =>{
        setPage(1);
    }, [filter, dateQuery]);

    const fetchTasks= async() =>{
        try{
            const res = await api.get(`/tasks?filter=${dateQuery}`);
            setTaskBuffer(res.data.tasks);
            setActiveTaskCount(res.data.activeCount);
            setCompleteTaskCount(res.data.completeCount);
        } catch (error){
            console.error("Lỗi khi xảy ra truy vấn tasks :" , error);
            toast.error("Lỗi khi xảy ra truy vấn tasks.");
        }
    };
    const handleTaskChanged = () =>{
        fetchTasks();
    };

    const handleNext = () =>{
        if (page< totalPages){
            setPage((prev) => prev +1);
        }
    };

    const handlePreV = () =>{
        if (page > 1){
            setPage((prev) => prev -1);
        }
    };

    const handlePageChange = (newPage) => {
        setPage(newPage);
    }
    //biến
    const filteredTasks = TaskBuffer.filter((task) =>{
        switch (filter){
            case 'active':
                return task.status === "active";
            case 'completed':
                return task.status === "complete";
            default : 
                return true;
        }
    });

    const visibleTasks = filteredTasks.slice(
        (page - 1) * visibleTaskLimit, 
        page * visibleTaskLimit
    );
    if (visibleTasks.length === 0){
        handlePreV();
    }
    const totalPages = Math.ceil(filteredTasks.length  / visibleTaskLimit);
    
    return (
        <div className="relative min-h-screen w-full">
            {/* Nền gradient */}
            <div
                className="fixed inset-0 -z-10"
               style={{
            background: `
                radial-gradient(120% 60% at 50% 100%, #574b94 0%, #8b72c8 45%, transparent 75%),
                linear-gradient(to bottom, #f5f3d7 0%, #f8d6c8 45%, #d9b3c9 70%, #a894dc 100%)
            `,
            }}
            />

            <div className="container pt-8 mx-auto">
            <div className='w-full max-w-2xl p-6 mx-auto space-y-6'>
                {/*Đầu Trang */}
                <Header/>

                {/*Tạo nhiệm vụ */}
                <AddTask handleNewTaskAdded = {handleTaskChanged}/>

                {/*Thống kê và bộ lọc */}
                <StatsAndFilters
                    filter={filter}
                    setFilter = {setFilter}
                    activeTasksCount={activeTaskCount}
                    completedTasksCount={completeTaskCount}
                />

                {/*Danh sách nhiệm vụ*/}
                <TaskList 
                    filteredTasks={visibleTasks} 
                    filter={filter}
                    handleTaskChanged={handleTaskChanged}    
                />

                {/*Phân trang và lọc theo Date*/}
                <div className='flex flex-col items-center justify-between gap-6 sm:flex-row'>
                    <TaskListPagination
                        handleNext = {handleNext}
                        handlePreV = {handlePreV}
                        handlePageChange = {handlePageChange}
                        page = {page}
                        totalPages = {totalPages}
                    />
                    <DateTimeFilter dateQuery={dateQuery} setDateQuery={setDateQuery}/>
                </div>

                {/*Chân Trang */}
                <Footer
                    activeTasksCount={activeTaskCount}
                    completedTasksCount={completeTaskCount}
                />
            </div>
             </div>
            </div>
    )
};

export default HomePage
