class ApiResponse<T> {
  constructor(
    public readonly statusCode: number,
    public readonly data: T,
    public readonly message: string = "Success",
  ) {
    this.success = statusCode < 400;
  }

  public readonly success: boolean;
}

export { ApiResponse };
