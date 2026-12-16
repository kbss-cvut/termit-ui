import * as React from "react";
import Comment, { CommentReaction, ReactionType } from "../../model/Comment";
import User from "../../model/User";
import { useSelector } from "react-redux";
import TermItState from "../../model/TermItState";
import { FaRegThumbsUp, FaThumbsUp } from "react-icons/fa";
import { useI18n } from "../hook/useI18n";

interface CommentLikesProps {
  reactions: CommentReaction[];
  comment: Comment;

  addReaction: (comment: Comment, reactionType: string) => void;
  removeReaction: (comment: Comment) => void;
}

export function isMine(comment: Comment, user: User) {
  return comment.author!.iri !== user.iri;
}

const CommentLikes: React.FC<CommentLikesProps> = ({
  reactions,
  addReaction,
  removeReaction,
  comment,
}) => {
  const { i18n } = useI18n();
  const currentUser = useSelector((state: TermItState) => state.user);
  const likes = reactions.filter(
    (r) => r.types.indexOf(ReactionType.LIKE) !== -1
  );
  const reacted =
    likes.find((cr) => cr.actor.iri === currentUser.iri) !== undefined;
  const IconElem = reacted ? FaThumbsUp : FaRegThumbsUp;
  const title = reacted ? "comments.comment.like.on" : "comments.comment.like";
  let onClick;
  let iconClass;
  if (isMine(comment, currentUser)) {
    onClick = () => {
      if (reacted) {
        removeReaction(comment);
      } else {
        addReaction(comment, ReactionType.LIKE);
      }
    };
    iconClass = "actionable-reaction";
  }
  return (
    <div className="d-inline-block ml-2">
      <IconElem className={iconClass} title={i18n(title)} onClick={onClick} />
      &nbsp;
      {likes.length}
    </div>
  );
};

export default CommentLikes;
