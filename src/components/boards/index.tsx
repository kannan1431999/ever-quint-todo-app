import PodWrapper from "../podWrapper";
import Wrapper from "../wrapper";
import TaskBoards from "./taskBoards";

const Boards = () => {
  return (
    <Wrapper>
      <PodWrapper>
        <TaskBoards />
      </PodWrapper>
    </Wrapper>
  );
};

export default Boards;
