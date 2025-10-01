"use client";
import React from "react";
import dashboardicon1 from "@/public/dashbord-item1.png";
import dashboardicon2 from "@/public/dashbord-item2.png";
import dashboardicon3 from "@/public/dashbord-item3.png";
import dashboardicon4 from "@/public/dashbord-item4.png";
import dashboardicon5 from "@/public/dashbord-item5.png";
import dashboardicon6 from "@/public/dashbord-item6.png";

import instructorImage1 from "@/public/Instructor-01.png";
import instructorImage2 from "@/public/Instructor-02.png";
import instructorImage3 from "@/public/Instructor-03.png";
import instructorImage4 from "@/public/Instructor-04.png";
import instructorImage5 from "@/public/Instructor-05.png";
import instructorImage6 from "@/public/Instructor-06.png";

import RecentCourse1 from "@/public/RecentCourse-1.png";
import RecentCourse2 from "@/public/RecentCourse-2.png";
import RecentCourse3 from "@/public/RecentCourse-3.png";
import RecentCourse4 from "@/public/RecentCourse-4.png";
import RecentCourse5 from "@/public/RecentCourse-5.png";
import RecentCourse6 from "@/public/RecentCourse-6.png";

const instructorsData = [
  {
    id: 1,
    name: "Kathryn Murphy",
    courses: 17,
    students: 2132,
    reviews: "4.8(55K+ Students)",
    img: instructorImage1,
  },
  {
    id: 2,
    name: "Leslie Alexander",
    courses: 6,
    students: 234,
    reviews: "4.8(55K+ Students)",
    img: instructorImage2,
  },
  {
    id: 3,
    name: "Savannah Nguyen",
    courses: 12,
    students: 113,
    reviews: "4.8(55K+ Students)",
    img: instructorImage3,
  },
  {
    id: 4,
    name: "Ralph Edwards",
    courses: 13,
    students: 231,
    reviews: "4.8(55K+ Students)",
    img: instructorImage4,
  },
  {
    id: 5,
    name: "Jane Cooper",
    courses: 8,
    students: 190,
    reviews: "4.8(55K+ Students)",
    img: instructorImage5,
  },
  {
    id: 6,
    name: "Michael Lee",
    courses: 9,
    students: 305,
    reviews: "4.7(60K+ Students)",
    img: instructorImage6,
  },
];

const RecentCourseData = [
  {
    id: 1,
    name: "Vuejs Courses",
    time: "5 hr 45 min",
    lesson: 10,
    students: 193,
    img: RecentCourse1,
  },
  {
    id: 2,
    name: "Swift Courses",
    time: "5 hr 45 min",
    lesson: 16,
    students: 193,
    img: RecentCourse2,
  },
  {
    id: 3,
    name: "Objective C Courses",
    time: "5 hr 45 min",
    lesson: 5,
    students: 542,
    img: RecentCourse3,
  },
  {
    id: 4,
    name: "NodeJS Courses",
    time: "5 hr 45 min",
    lesson: 20,
    students: 321,
    img: RecentCourse4,
  },
  {
    id: 5,
    name: "Django Courses",
    time: "5 hr 45 min",
    lesson: 20,
    students: 209,
    img: RecentCourse5,
  },
  {
    id: 6,
    name: "ReactJS Courses",
    time: "6 hr 30 min",
    lesson: 25,
    students: 450,
    img: RecentCourse6,
  },
];
const CourseData = [
  {
    id: 1,
    name: "Vaccine Development",
    Enroll: 40,
  },
  {
    id: 2,
    name: "Clinical Trials",
    Enroll: 35,
  },
  {
    id: 3,
    name: "Epidemiology",
    Enroll: 50,
  },
  {
    id: 4,
    name: "Genetics",
    Enroll: 28,
  },
  {
    id: 5,
    name: "Biostatistics",
    Enroll: 42,
  },
  {
    id: 6,
    name: "Public Health",
    Enroll: 65,
  },
];

import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-regular-svg-icons/faStar";
const Main = () => {
  return (
    <>
      <h2 className="font-semibold text-2xl pb-5">DashBoard</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 mb-5">
        <div className="p-5 rounded-xl bg-white w-full flex justify-between items-start gap-3 shadow-xl">
          <div>
            <p className="text-[#4f586d] text-md font-normal">Total Coursese</p>
            <h6 className="text-[$404a60] text-2xl font-medium pb-3">2000+</h6>
            <Link
              href="/"
              className="text-[#006dca] text-xs font-medium cursor-pointer"
            >
              View All
            </Link>
          </div>
          <div className="dashboard-icon bg-[#066dca] min-w-10 min-h-10 flex justify-center items-center rounded-full cursor-pointer">
            <Image
              src={dashboardicon1}
              alt="dashboard-icon"
              className="object-cover"
            />
          </div>
        </div>
        <div className="p-5 rounded-xl bg-white w-full flex justify-between items-start gap-3 shadow-xl">
          <div>
            <p className="text-[#4f586d] text-md font-normal">
              Enrolled Coursese
            </p>
            <h6 className="text-[$404a60] text-2xl font-medium pb-3">200+</h6>
            <Link
              href="/"
              className="text-[#006dca] text-xs font-medium cursor-pointer"
            >
              View All
            </Link>
          </div>
          <div className="dashboard-icon bg-[#06ca8c] min-w-10 min-h-10 flex justify-center items-center rounded-full cursor-pointer">
            <Image
              src={dashboardicon2}
              alt="dashboard-icon"
              className="object-cover"
            />
          </div>
        </div>
        <div className="p-5 rounded-xl bg-white w-full flex justify-between items-start gap-3 shadow-xl">
          <div>
            <p className="text-[#4f586d] text-md font-normal">
              Active Coursese
            </p>
            <h6 className="text-[$404a60] text-2xl font-medium pb-3">100+</h6>
            <Link
              href="/"
              className="text-[#006dca] text-xs font-medium cursor-pointer"
            >
              View All
            </Link>
          </div>
          <div className="dashboard-icon bg-[#cab606] min-w-10 min-h-10 flex justify-center items-center rounded-full cursor-pointer">
            <Image
              src={dashboardicon3}
              alt="dashboard-icon"
              className="object-cover"
            />
          </div>
        </div>
        <div className="p-5 rounded-xl bg-white w-full flex justify-between items-start gap-3 shadow-xl">
          <div>
            <p className="text-[#4f586d] text-md font-normal">
              Completed Coursese
            </p>
            <h6 className="text-[$404a60] text-2xl font-medium pb-3">50+</h6>
            <Link
              href="/"
              className="text-[#006dca] text-xs font-medium cursor-pointer"
            >
              View All
            </Link>
          </div>
          <div className="dashboard-icon bg-[#098d99] min-w-10 min-h-10 flex justify-center items-center rounded-full cursor-pointer">
            <Image
              src={dashboardicon4}
              alt="dashboard-icon"
              className="object-cover"
            />
          </div>
        </div>
        <div className="p-5 rounded-xl bg-white w-full flex justify-between items-start gap-3 shadow-xl">
          <div>
            <p className="text-[#4f586d] text-md font-normal">Toatal Student</p>
            <h6 className="text-[$404a60] text-2xl font-medium pb-3">50000+</h6>
            <Link
              href="/"
              className="text-[#006dca] text-xs font-medium cursor-pointer"
            >
              View All
            </Link>
          </div>
          <div className="dashboard-icon bg-[#9c06ca] min-w-10 min-h-10 flex justify-center items-center rounded-full cursor-pointer">
            <Image
              src={dashboardicon5}
              alt="dashboard-icon"
              className="object-cover"
            />
          </div>
        </div>
        <div className="p-5 rounded-xl bg-white w-full flex justify-between items-start gap-3 shadow-xl">
          <div>
            <p className="text-[#4f586d] text-md font-normal">
              Toatal Earnings
            </p>
            <h6 className="text-[$404a60] text-2xl font-medium pb-3">
              $1000000+
            </h6>
            <Link
              href="/"
              className="text-[#006dca] text-xs font-medium cursor-pointer"
            >
              View All
            </Link>
          </div>
          <div className="dashboard-icon bg-[#ca067f] min-w-10 min-h-10 flex justify-center items-center rounded-full cursor-pointer">
            <Image
              src={dashboardicon6}
              alt="dashboard-icon"
              className="object-cover"
            />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
        <div className="bg-white rounded-xl shadow-md p-4 border border-[#dee2e6]">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-sm font-semibold text-[#404a60]">
              Popular Instructor
            </h2>
            <a href="#" className="text-blue-500 text-xs">
              View All
            </a>
          </div>
          <div className="overflow-y-auto overflow-x-scroll rounded-xl">
            <table className="w-full min-w-[600px]">
              <thead>
                <tr className="bg-[#f3f8fe] text-xs text-[#404a60]">
                  <th className="py-3 px-4 text-left cursor-pointer font-medium">
                    Instructor
                  </th>
                  <th className="py-3 px-4 text-left cursor-pointer font-medium">
                    Courses
                  </th>
                  <th className="py-3 px-4 text-left cursor-pointer font-medium">
                    Students
                  </th>
                  <th className="py-3 px-4 text-left cursor-pointer font-medium">
                    Reviews
                  </th>
                </tr>
              </thead>
              <tbody>
                {instructorsData.map((instructor) => (
                  <tr
                    key={instructor.id}
                    className="border-t border-[#dee2e6] hover:bg-gray-50 transition-colors"
                  >
                    <td className="flex items-center gap-3 py-3 px-4">
                      <Image
                        src={instructor.img}
                        alt={instructor.name}
                        width={40}
                        height={40}
                        className="rounded-full"
                      />
                      <span className="text-[#404a60] text-xs font-normal">
                        {instructor.name}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-xs font-normal text-[#404a60]">
                      {instructor.courses}
                    </td>
                    <td className="py-3 px-4 text-xs font-normal text-[#404a60]">
                      {instructor.students}
                    </td>
                    <td className="py-3 px-4 text-xs font-normal text-[#404a60]">
                      <FontAwesomeIcon
                        icon={faStar}
                        className="text-yellow-500 pe-2"
                      />
                      {instructor.reviews}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-md p-4 border border-[#dee2e6]">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-sm font-semibold text-[#404a60]">
              Recent Courses
            </h2>
            <a href="#" className="text-blue-500 text-xs">
              View All
            </a>
          </div>
          <div className="overflow-y-auto overflow-x-scroll rounded-xl">
            <table className="w-full min-w-[600px]">
              <thead>
                <tr className="bg-[#f3f8fe] text-xs text-[#404a60]">
                  <th className="py-3 px-4 text-left cursor-pointer font-medium">
                    Course Title | Hours
                  </th>
                  <th className="py-3 px-4 text-left cursor-pointer font-medium">
                    Total Lesson
                  </th>
                  <th className="py-3 px-4 text-left cursor-pointer font-medium">
                    Students
                  </th>
                </tr>
              </thead>
              <tbody>
                {RecentCourseData.map((recent) => (
                  <tr
                    key={recent.id}
                    className="border-t border-[#dee2e6] hover:bg-gray-50 transition-colors"
                  >
                    <td className="flex items-center gap-3 py-3 px-4">
                      <Image
                        src={recent.img}
                        alt={recent.name}
                        width={40}
                        height={40}
                        className="rounded-full"
                      />
                      <span className="text-[#404a60] text-xs font-normal">
                        {recent.name}
                        <p className="text-xs text-[#404a60]">{recent.time}</p>
                      </span>
                    </td>
                    <td className="py-3 px-4 text-xs font-normal text-[#404a60]">
                      {recent.lesson}
                    </td>
                    <td className="py-3 px-4 text-xs font-normal text-[#404a60]">
                      {recent.students}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div className="flex justify-between items-start flex-wrap lg:flex-nowrap gap-5">
        <div className="bg-white rounded-xl shadow-md p-4 border border-[#dee2e6] w-full lg:w-[60%]">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-sm font-semibold text-[#404a60]">Chart</h2>
          </div>
        </div>
      </div>
    </>
  );
};

export default Main;
