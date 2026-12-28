import { Spinner } from "@/components/ui/spinner";

export default function Loading() {
  return (
    <div
      role="status"
      className="container-page flex min-h-[50dvh] items-center justify-center py-20 text-body-md text-muted"
    >
      <Spinner className="mr-3" />
      Getting Mithra ready…
    </div>
  );
}
