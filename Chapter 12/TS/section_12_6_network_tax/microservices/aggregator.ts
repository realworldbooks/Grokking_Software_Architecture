import {
  MockPostServiceClient,
  MockAuthorServiceClient,
  MockCommentServiceClient,
} from "./mockClients.js";

export class PostServiceUnavailableError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "PostServiceUnavailableError";
  }
}

export class AggregatorGateway {
  private readonly _postClient: MockPostServiceClient;
  private readonly _authorClient: MockAuthorServiceClient;
  private readonly _commentClient: MockCommentServiceClient;

  constructor(
    postClient: MockPostServiceClient,
    authorClient: MockAuthorServiceClient,
    commentClient: MockCommentServiceClient
  ) {
    this._postClient = postClient;
    this._authorClient = authorClient;
    this._commentClient = commentClient;
  }

  async getBlogDetailsAsync(blogId: number) {
    // TAX 1: The Latency Tax - fire 3 HTTP calls across the wire.
    const postTask = this._postClient.getPost(blogId);
    const authorTask = this._authorClient.getAuthor(blogId);
    const commentsTask = this._commentClient.getComments(blogId);

    // TAX 2: The Reliability Tax - wait for the network.
    const [postResponse, authorResponse, commentsResponse] = await Promise.all([
      postTask,
      authorTask,
      commentsTask,
    ]);

    if (!postResponse.isSuccess || "error" in postResponse.payload)
      throw new PostServiceUnavailableError("Core post data unavailable.");

    const post = postResponse.payload;
    const author =
      authorResponse.isSuccess && "name" in authorResponse.payload
        ? authorResponse.payload
        : { name: undefined };

    // TAX 3: Partial Failures - serve page without comments.
    const comments =
      commentsResponse.isSuccess && "comments" in commentsResponse.payload
        ? commentsResponse.payload.comments
        : [];

    return { post, author, comments };
  }
}
