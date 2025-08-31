"use client";

import Link from "next/link";
import {useEffect} from "react";
import {useRouter} from "next/navigation";

const NotFoundPage = () => {
  const router = useRouter()

  useEffect(() => {
    setTimeout(() => {
      router.push('/')
    }, 3000)
    console.log("Test")
  }, [])

  return (
    <div className={'not-found'}>
      {/* Ой... */}
      <h1>Ooops... Page not found.</h1>
      {/* Такой страницы здесь нет! */}
      <h2>The link might be corrupted.</h2>
      {/* Перейти на главную страницу */}
      <p>Go to <Link href={'/'}>Main</Link></p>
    </div>
  );
};

export default NotFoundPage;
