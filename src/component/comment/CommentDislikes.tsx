import * as React from "react";
import Comment, { CommentReaction, ReactionType } from "../../model/Comment";
import { useSelector } from "react-redux";
import TermItState from "../../model/TermItState";
import { FaRegThumbsDown, FaThumbsDown } from "react-icons/fa";
import { useI18n } from "../hook/useI18n";
import { isMine } from "./CommentLikes";

interface CommentDislikesProps {
  reactions: CommentReaction[];
  comment: Comment;

  addReaction: (comment: Comment, reactionType: string) => void;
  removeReaction: (comment: Comment) => void;
}

const CommentDislikes: React.FC<CommentDislikesProps> = ({
  reactions,
  addReaction,
  removeReaction,
  comment,
}) => {
  const { i18n } = useI18n();
  const currentUser = useSelector((state: TermItState) => state.user);
  const dislikes = reactions.filter(
    (r) => r.types.indexOf(ReactionType.DISLIKE) !== -1
  );
  const reacted =
    dislikes.find((cr) => cr.actor.iri === currentUser.iri) !== undefined;
  const IconElem = reacted ? FaThumbsDown : FaRegThumbsDown;
  const title = reacted
    ? "comments.comment.dislike.on"
    : "comments.comment.dislike";
  let onClick;
  let iconClass;
  if (isMine(comment, currentUser)) {
    onClick = () => {
      if (reacted) {
        removeReaction(comment);
      } else {
        addReaction(comment, ReactionType.DISLIKE);
      }
    };
    iconClass = "actionable-reaction";
  }
  return (
    <div className="d-inline-block ml-2">
      <IconElem className={iconClass} title={i18n(title)} onClick={onClick} />
      &nbsp;
      {dislikes.length}
    </div>
  );
};

export default CommentDislikes;
