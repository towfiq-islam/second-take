import { Container } from "@/components/layout/Container";

export default function Loading() {
  return (
    <div className="min-h-screen bg-[#f7f4ed]">
      <div className="h-16 border-b border-[#c9beb0] md:h-[72px]" />
      <Container className="flex animate-pulse flex-col gap-12 py-8 md:py-12">
        <div className="grid grid-cols-1 gap-8 border-b border-[#c9beb0] pb-12 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <div className="h-4 w-28 rounded bg-[#efeae0]" />
            <div className="h-14 w-3/4 rounded bg-[#efeae0]" />
            <div className="h-5 w-48 rounded bg-[#efeae0]" />
            <div className="h-14 w-full rounded bg-[#efeae0]" />
            <div className="h-11 w-36 rounded-[4px] bg-[#efeae0]" />
          </div>
          <div className="aspect-[16/10] w-full border border-[#c9beb0] bg-[#efeae0] md:col-span-7" />
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-[380px] rounded-[4px] border border-[#c9beb0] bg-[#fffcf6]"
            />
          ))}
        </div>
      </Container>
    </div>
  );
}
