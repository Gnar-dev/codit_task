import Image from "next/image";
import Link from "next/link";

/*
 * 모든 페이지 상단에 노출되는 공통 헤더입니다.
 * 로고 클릭 시 홈(/)으로 이동합니다.
 */
const Gnb = () => {
  return (
    <header className="sticky top-0 z-50 h-[60px] border-b border-[var(--color-slate-200)] bg-white">
      <div className="mx-auto flex h-full w-full max-w-[1200px] items-center px-4 md:px-6 lg:px-0">
        <Link href="/" aria-label="홈으로 이동">
          {/* 모바일 로고 */}
          <Image
            src="/assets/icons/logo_S.png"
            alt="Todo List"
            width={71}
            height={40}
            priority
            className="block h-auto w-[71px] md:hidden"
          />

          {/* 태블릿/데스크탑 로고 */}
          <Image
            src="/assets/icons/logo_B.png"
            alt="Todo List"
            width={151}
            height={40}
            priority
            className="hidden h-auto w-[151px] md:block"
          />
        </Link>
      </div>
    </header>
  );
};

export default Gnb;
