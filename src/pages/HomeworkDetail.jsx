import { useParams } from 'react-router-dom';
import ReadingHomeworkView from '../components/homework/ReadingHomeworkView';
import ListeningHomeworkView from '../components/homework/ListeningHomeworkView';
import SchoolPracticeView from '../components/homework/SchoolPracticeView';
import PreIeltsListening1View from '../components/homework/PreIeltsListening1View';
import SpeakingPracticeRoom from './SpeakingPracticeRoom';
import { PRE_IELTS_LISTENING_1_DETAIL, getHomeworkDetailById } from '../data/homeworkData';

export default function HomeworkDetail() {
  const { id } = useParams();
  const homework = getHomeworkDetailById(id) || PRE_IELTS_LISTENING_1_DETAIL;

  // If this is a Speaking homework, render the Speaking Practice Room
  if (homework?.skill === 'Speaking' || homework?.isSpeaking) {
    return <SpeakingPracticeRoom customTopicId={homework.speakingTopicId || homework.id} />;
  }

  // School English exercises (Lớp 6-12 / Đề cương): Render the vertical layout
  if (
    homework?.category === 'school' ||
    homework?.layout === 'vertical' ||
    homework?.levelId?.startsWith('grade-') ||
    homework?.level?.includes('Lớp')
  ) {
    return (
      <SchoolPracticeView
        key={homework.id}
        practice={homework}
        mode="homework"
        parentPath="/homework"
        parentLabel="Bài tập về nhà"
        storagePrefix="dream_hw_"
        historyKey="dream_homework_history"
      />
    );
  }

  // If this is a Reading homework, render the specialized split-screen IELTS Reading component
  if (homework?.skill === 'Reading') {
    return <ReadingHomeworkView key={homework.id} homework={homework} />;
  }

  // If this is a modern Listening homework with passages, render the specialized Listening component
  if (homework?.skill === 'Listening' && homework?.passages) {
    return <ListeningHomeworkView key={homework.id} homework={homework} />;
  }

  return (
    <PreIeltsListening1View
      key={homework?.id || id || 'pre-ielts-listening-1'}
      homework={homework}
      id={homework?.id || id || 'pre-ielts-listening-1'}
      mode="homework"
      parentPath="/homework"
      parentLabel="Bài tập về nhà"
      storagePrefix="dream_hw_"
      historyKey="dream_homework_history"
    />
  );
}
