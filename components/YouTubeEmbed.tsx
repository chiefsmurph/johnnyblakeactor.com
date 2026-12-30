import styles from "./YouTubeEmbed.module.css";
type Props = {
  videoId: string;
  title?: string;
};

export default function YouTubeEmbed({ videoId, title = "Johnny Blake Acting Reel" }: Props) {
  return (
    <div className={styles.videoWrapper}>
      <iframe
        src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&enablejsapi=1`}
        title={title}
        data-video={title}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    </div>
  );
}
