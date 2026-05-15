import { imageScenes } from '../../data/landingContent';
import { ImageStorySection } from './ImageStorySection';

export function SystemSection() {
  return (
    <>
      {imageScenes.map((scene, index) => (
        <ImageStorySection scene={scene} index={index} key={scene.id} />
      ))}
    </>
  );
}
