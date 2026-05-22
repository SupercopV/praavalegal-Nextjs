export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f4f5fb] dark:bg-[#0b0e1f]">
      {/* Decorative background pills */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute left-[-80px] top-[120px] h-[34px] w-[260px] rounded-full bg-[#e7eaf6]" />
        <div className="absolute left-[40px] top-[260px] h-[34px] w-[420px] rounded-full bg-[#e7eaf6]" />
        <div className="absolute right-[-120px] top-[80px] h-[44px] w-[420px] rounded-full bg-[#e7eaf6]" />
        <div className="absolute right-[-40px] top-[200px] h-[34px] w-[300px] rounded-full bg-[#e7eaf6]" />
        <div className="absolute right-[60px] top-[320px] h-[34px] w-[360px] rounded-full bg-[#e7eaf6]" />
        <div className="absolute right-[-60px] bottom-[160px] h-[44px] w-[520px] rounded-full bg-[#e7eaf6]" />
        <div className="absolute left-[-100px] bottom-[80px] h-[34px] w-[300px] rounded-full bg-[#e7eaf6]" />
      </div>

      <section className="relative mx-auto max-w-[1240px] px-4 pb-10 pt-6 sm:px-6 md:px-10 md:pt-8 lg:h-[820px] lg:px-16 lg:pt-10">
        <div className="relative z-20 max-w-[580px] self-start fade-up enter-d1">
          <h1
            className="w-full max-w-[250px] text-left text-[28px] font-light leading-[1.08] tracking-[-0.03em] text-[#7377a8] dark:text-[#b3bce5] sm:w-auto sm:max-w-none sm:text-[43px] lg:text-[56px]"
            style={{ wordSpacing: '0.08em' }}
          >
            <span className="sm:hidden">
              A single platform to<br />
              <span className="font-semibold text-[#6971aa] dark:text-[#d4ddff]">manage</span>{' '}
              every part<br />
              of your <span className="font-semibold text-[#6971aa] dark:text-[#d4ddff]">legal work</span>
            </span>
            <span className="hidden sm:inline">
              A single platform to<br />
              <span className="font-semibold text-[#6971aa] dark:text-[#d4ddff]">manage</span>{' '}
              every part of<br />
              your <span className="font-semibold text-[#6971aa] dark:text-[#d4ddff]">legal work</span>
            </span>
          </h1>
          <p
            className="mt-6 w-full max-w-[260px] text-left text-[16px] font-normal leading-[1.45] text-[#3955ff] dark:text-[#88a0ff] sm:w-[70%] sm:max-w-[460px] sm:text-[18px] lg:text-[19px]"
            style={{ wordSpacing: '0.06em' }}
          >
            Track matters, coordinate schedules, manage clients, centralize documents, and handle
            communication - all in one system.
          </p>

          {/* Mobile / tablet stacked pills */}
          <div className="relative mt-8 w-full max-w-[360px] lg:hidden" style={{ height: 260 }}>
            <div className="relative h-[260px] w-[360px]">
              <div
                className="card-base bg-[#2f46ff] shadow-[0_14px_32px_rgba(47,70,255,0.28)] absolute right-1 top-2 w-[166px] !h-[46px] !rounded-[100px] !px-[16px] py-[10px] float-mid card-hover"
                style={{ gap: 2, transform: 'rotate(10.2deg)' }}
              >
                <span className="shrink-0 -mr-2 flex h-9 w-9 items-center justify-start" style={{ transform: 'rotate(-12deg)' }}>
                  <img src="/icons/billing.svg" alt="" className="h-7 w-7 object-contain" />
                </span>
                <span className="text-[18px] font-normal tracking-tight text-white">Billing</span>
              </div>

              <div
                className="card-base bg-[#e67e2b] shadow-[0_14px_32px_rgba(230,126,43,0.28)] absolute left-[6px] top-[10px] w-[151px] !h-[46px] !rounded-[100px] !px-[16px] py-[10px] float-slow card-hover"
                style={{ gap: 2, transform: 'rotate(-10.2deg)' }}
              >
                <span className="shrink-0 -mr-2 flex h-9 w-9 items-center justify-start" style={{ transform: 'rotate(12deg)' }}>
                  <img src="/icons/matter.svg" alt="" className="h-7 w-7 object-contain" />
                </span>
                <span className="text-[18px] font-normal tracking-tight text-white">Matters</span>
              </div>

              <div
                className="card-base bg-[#9ea6ef] shadow-[0_14px_32px_rgba(106,123,214,0.30)] absolute left-[111px] top-[80px] flex w-[300px] !h-[46px] !rounded-[90px] overflow-hidden !px-[14px] float-slow card-hover items-center"
                style={{ gap: 10, transform: 'rotate(5.54deg)' }}
              >
                <div className="h-6 w-1 rounded-full bg-[#eb7a24]" />
                <div className="grid h-6 w-6 place-items-center rounded-full bg-[#f4c8ab]">
                  <img src="/icons/flaticon-avatar.png" alt="Avatar" className="h-4 w-4 object-contain" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-[14px] font-normal leading-none text-[#0c144b]">John Doe - Portal</p>
                  <p className="mt-1 truncate text-[10px] leading-none text-[#6a77bc]">MAT-2233 - 2 h ago</p>
                </div>
              </div>

              <div
                className="card-base bg-[#2f254d] shadow-[0_14px_32px_rgba(47,37,77,0.35)] absolute left-[36px] top-[130px] w-[166px] !h-[46px] !rounded-[100px] !px-[16px] py-[10px] float-mid card-hover"
                style={{ gap: 2, transform: 'rotate(11.31deg)' }}
              >
                <span className="shrink-0 -mr-2 flex h-9 w-9 items-center justify-start" style={{ transform: 'rotate(-13.31deg)' }}>
                  <img src="/icons/task.svg" alt="" className="h-7 w-7 object-contain" />
                </span>
                <span className="text-[18px] font-normal tracking-tight text-[#f08c2b]">Tasks</span>
              </div>

              <div
                className="card-base bg-[#2f254d] shadow-[0_14px_32px_rgba(47,37,77,0.35)] absolute left-[145px] top-[190px] w-[200px] !h-[46px] !rounded-[100px] !px-[16px] py-[10px] float-mid card-hover"
                style={{ gap: 2, transform: 'rotate(-5.72deg)' }}
              >
                <span className="shrink-0 -mr-2 flex h-9 w-9 items-center justify-start" style={{ transform: 'rotate(6.73deg)' }}>
                  <img src="/icons/document.svg" alt="" className="h-7 w-7 object-contain" />
                </span>
                <span className="text-[18px] font-normal tracking-tight text-[#f08c2b]">Documents</span>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop floating pills */}
        <div className="absolute inset-0 z-10 hidden lg:block">
          <div
            className="card-base bg-[#2f46ff] shadow-[0_14px_32px_rgba(47,70,255,0.28)] absolute right-[160px] top-[290px] flex w-[430px] items-center float-mid card-hover"
            style={{ gap: 12, transform: 'rotate(9.35deg)' }}
          >
            <span className="shrink-0 -mr-2 flex h-20 w-20 items-center justify-start" style={{ transform: 'rotate(-11deg)' }}>
              <img src="/icons/billing_window.svg" alt="" className="h-16 w-16 object-contain" />
            </span>
            <span className="text-[26px] font-normal tracking-tight text-white">Billing</span>
          </div>

          <div
            className="card-base bg-[#e67e2b] shadow-[0_14px_32px_rgba(230,126,43,0.28)] absolute left-[240px] top-[430px] flex w-[360px] items-center float-slow card-hover"
            style={{ gap: 12, transform: 'rotate(-9.35deg)' }}
          >
            <span className="shrink-0 -mr-2 flex h-20 w-20 items-center justify-start" style={{ transform: 'rotate(11deg)' }}>
              <img src="/icons/matter_window.svg" alt="" className="h-16 w-16 object-contain" />
            </span>
            <span className="text-[26px] font-normal tracking-tight text-white">Matters</span>
          </div>

          <div
            className="card-base bg-[#9ea6ef] shadow-[0_14px_32px_rgba(106,123,214,0.30)] absolute left-[620px] top-[430px] flex h-[96px] w-[390px] items-center float-slow card-hover !pl-10"
            style={{ gap: 8, transform: 'rotate(3.4deg)' }}
          >
            <div className="h-11 w-1 rounded-full bg-[#eb7a24]" />
            <div className="grid h-11 w-11 place-items-center rounded-full bg-[#f4c8ab]">
              <img src="/icons/flaticon-avatar.png" alt="Avatar" className="h-7 w-7 object-contain" />
            </div>
            <div className="ml-2 min-w-0">
              <p className="truncate text-[16px] font-normal leading-none text-[#0c144b]">John Doe - Portal</p>
              <p
                className="mt-1 max-w-[180px] text-[11px] leading-tight text-[#797DA7]"
                style={{ display: '-webkit-box', WebkitBoxOrient: 'vertical', WebkitLineClamp: 2, overflow: 'hidden' }}
              >
                Hey! Could you please review a document for me?
              </p>
              <p className="mt-1 truncate text-[11px] leading-none text-[#6a77bc]">MAT-2233 - 2 h ago</p>
            </div>
          </div>

          <div
            className="card-base bg-[#2f254d] shadow-[0_14px_32px_rgba(47,37,77,0.35)] absolute top-[572px] flex w-[360px] items-center float-mid card-hover"
            style={{ left: 'calc(50% - 180px)', gap: 12 }}
          >
            <span className="shrink-0 -mr-2 flex h-20 w-20 items-center justify-start">
              <img src="/icons/task_window.svg" alt="" className="h-16 w-16 object-contain" />
            </span>
            <span className="text-[26px] font-normal tracking-tight text-[#f08c2b]">Tasks</span>
          </div>

          <div
            className="card-base bg-[#2f254d] shadow-[0_14px_32px_rgba(47,37,77,0.35)] absolute right-[-82px] top-[540px] flex w-[480px] items-center float-mid card-hover"
            style={{ gap: 12, transform: 'rotate(-6.8deg)' }}
          >
            <span className="shrink-0 -mr-2 flex h-20 w-20 items-center justify-start" style={{ transform: 'rotate(8deg)' }}>
              <img src="/icons/document_window.svg" alt="" className="h-16 w-16 object-contain" />
            </span>
            <span className="text-[26px] font-normal tracking-tight text-[#f08c2b]">Documents</span>
          </div>
        </div>
      </section>
    </main>
  );
}
