import {
  HydratedDocument,
  Model,
  ProjectionType,
  QueryOptions,
  RootFilterQuery,
  UpdateQuery,
  UpdateWriteOpResult,
} from 'mongoose';

export class DBRepo<TDocument> {
  constructor(protected readonly model: Model<TDocument>) {}
  async create(data: Partial<TDocument>): Promise<HydratedDocument<TDocument>> {
    return this.model.create(data);
  }

  async findOne(
    filter: RootFilterQuery<TDocument>,
    projection?: ProjectionType<TDocument>,
    options?: QueryOptions<TDocument>,
  ): Promise<HydratedDocument<TDocument> | null> {
    return this.model.findOne(filter, projection, options);
  }

  async find({
    filter,
    select,
    options,
  }: {
    filter: RootFilterQuery<TDocument>;
    select?: ProjectionType<TDocument>;
    options?: QueryOptions<TDocument>;
  }): Promise<HydratedDocument<TDocument>[]> {
    return this.model.find(filter, select, options);
  }

  async paginate({
    filter,
    query,
    select,
    options,
  }: {
    filter: RootFilterQuery<TDocument>;
    query: { page: number; limit: number };
    select?: ProjectionType<TDocument>;
    options?: QueryOptions<TDocument>;
  }) {
    let { page } = query;
    const { limit } = query;
    if (page < 0) page = 1;
    page = page * 1 || 1;
    const skip = (page - 1) * limit;
    const finalOptions = {
      ...options,
      skip,
      limit,
    };
    const docs = await this.model.find(filter, select, finalOptions);
    const count = await this.model.countDocuments({
      deletedAt: { $exists: false },
    });
    const numberOfPage = Math.ceil(count / limit);
    return { docs, currentPage: page, countDocuments: count, numberOfPage };
  }

  async updateOne(
    filter: RootFilterQuery<TDocument>,
    update: UpdateQuery<TDocument>,
  ): Promise<UpdateWriteOpResult> {
    return this.model.updateOne(filter, update);
  }

  async findOneAndUpdate(
    filter: RootFilterQuery<TDocument>,
    update: UpdateQuery<TDocument>,
    options: QueryOptions = { new: true },
  ): Promise<TDocument | null> {
    return this.model.findOneAndUpdate(filter, update, options);
  }

  async findOneAndDelete(
    filter: RootFilterQuery<TDocument>,
    options: QueryOptions = {},
  ): Promise<TDocument | null> {
    return this.model.findOneAndDelete(filter, options);
  }

  async findById(
    id: string,
    options: QueryOptions = {},
  ): Promise<TDocument | null> {
    return this.model.findById(id, null, options);
  }
}
