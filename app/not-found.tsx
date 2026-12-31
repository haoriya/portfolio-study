import Link from "next/link";

export default function NotFound() {
  return (
    <div
      className="flex min-h-svh flex-col items-center justify-center 
    gap-6 px-4 pt-17.5 text-center"
    >
      <p className="text-6xl leading-none font-alice text-primary italic lg:text-7xl">
        404
      </p>
      <h1 className="text-3xl leading-tight font-alice font-extrabold lg:text-5xl">
        찾을 수 없는 작업이에요
      </h1>
      <p className="text-base leading-tight text-faint-foreground lg:text-lg">
        주소가 바뀌었거나 아직 올리지 않은 작업일 수 있어요.
      </p>

      <Link
        href="/works"
        className="mt-4 flex h-14 w-full max-w-md items-center justify-center rounded-sm
         bg-accent/70 text-base text-primary font-semibold hover:bg-accent lg:text-lg"
      >
        전체 작업 보기
      </Link>
    </div>
  );
}
