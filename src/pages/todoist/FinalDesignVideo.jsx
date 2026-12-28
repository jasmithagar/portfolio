import LaptopVideo from '@/components/case-study/LaptopVideo'

/** Screen recording of the final Todoist design. */
export default function FinalDesignVideo() {
  return (
    <LaptopVideo
      src="/videos/todoist/final-design.mp4"
      poster="/images/todoist/final-design-poster.png"
      label="Screen recording of the quick start guide, the tutorials window and the mini-player in the redesigned Todoist"
      frame={{
        src: '/images/todoist/laptop-frame.png',
        width: 1807,
        height: 1194,
      }}
      screenClass="top-[3.4%] left-[10.15%] h-[85.8%] w-[79.8%]"
    />
  )
}
