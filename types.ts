
export interface BookPage {
  pageNumber: number;
  partTitle: string;
  chinese: string;
  pinyin: string;
  french: string;
  english: string;
  prompt: string;
}

export interface BookState {
  currentPageIndex: number;
  generatedImages: Record<number, string>;
  isLoadingImage: boolean;
  isPlayingAudio: boolean;
}
