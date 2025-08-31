import Link from "next/link";

const NotFoundPage = () => {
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
