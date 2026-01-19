import type { LucideIcon } from 'lucide-react';
import { 
    Search, FlaskConical, Landmark, Library, Brain, BookMarked, Briefcase, Stethoscope,
    UtensilsCrossed, Languages, Sprout, Headphones, Feather, Book, Smile, School, Church,
    Castle, PenSquare, Swords, Compass, Scale, Lightbulb, Ghost, PanelTop, Code, Wand2,
    DraftingCompass, Megaphone, BookOpen, Paintbrush, BookCopy, Heart, Wind
} from 'lucide-react';
import { PlaceHolderImages, type ImagePlaceholder } from './placeholder-images';

export interface Book {
  id: string;
  title: string;
  author: string;
  publicationYear: number;
  description: string;
  shortDescription: string;
  coverImageId: string;
  categoryId: string;
  content: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  icon: LucideIcon;
}

export const categories: Category[] = [
    { id: '1', slug: 'am-thuc-nau-an', name: 'Ẩm thực - Nấu ăn', icon: UtensilsCrossed },
    { id: '2', slug: 'hoc-ngoai-ngu', name: 'Học Ngoại Ngữ', icon: Languages },
    { id: '3', slug: 'khoa-hoc-ky-thuat', name: 'Khoa Học - Kỹ Thuật', icon: FlaskConical },
    { id: '4', slug: 'kinh-te-quan-ly', name: 'Kinh Tế - Quản Lý', icon: Briefcase },
    { id: '5', slug: 'nong-lam-ngu', name: 'Nông - Lâm - Ngư', icon: Sprout },
    { id: '6', slug: 'sach-noi-mien-phi', name: 'Sách nói miễn phí', icon: Headphones },
    { id: '7', slug: 'tho-hay', name: 'Thơ Hay', icon: Feather },
    { id: '8', slug: 'tieu-thuyet-trung-quoc', name: 'Tiểu Thuyết Trung Quốc', icon: Book },
    { id: '9', slug: 'truyen-cuoi-tieu-lam', name: 'Truyện Cười - Tiếu Lâm', icon: Smile },
    { id: '10', slug: 'truyen-teen-tuoi-hoc-tro', name: 'Truyện Teen - Tuổi Học Trò', icon: School },
    { id: '11', slug: 'van-hoa-ton-giao', name: 'Văn Hóa - Tôn Giáo', icon: Church },
    { id: '12', slug: 'co-tich-than-thoai', name: 'Cổ Tích - Thần Thoại', icon: Castle },
    { id: '13', slug: 'hoi-ky-tuy-but', name: 'Hồi Ký - Tuỳ Bút', icon: PenSquare },
    { id: '14', slug: 'kiem-hiep-tien-hiep', name: 'Kiếm Hiệp - Tiên Hiệp', icon: Swords },
    { id: '15', slug: 'lich-su-chinh-tri', name: 'Lịch Sử - Chính Trị', icon: Landmark },
    { id: '16', slug: 'phieu-luu-mao-hiem', name: 'Phiêu Lưu - Mạo Hiểm', icon: Compass },
    { id: '17', slug: 'tam-ly-ky-nang-song', name: 'Tâm Lý - Kỹ Năng Sống', icon: Brain },
    { id: '18', slug: 'thu-vien-phap-luat', name: 'Thư Viện Pháp Luật', icon: Scale },
    { id: '19', slug: 'triet-hoc', name: 'Triết Học', icon: Lightbulb },
    { id: '20', slug: 'truyen-ma-truyen-kinh-di', name: 'Truyện Ma - Truyện Kinh Dị', icon: Ghost },
    { id: '21', slug: 'truyen-tranh', name: 'Truyện Tranh', icon: PanelTop },
    { id: '22', slug: 'van-hoc-viet-nam', name: 'Văn Học Việt Nam', icon: BookMarked },
    { id: '23', slug: 'cong-nghe-thong-tin', name: 'Công Nghệ Thông Tin', icon: Code },
    { id: '24', slug: 'huyen-bi-gia-tuong', name: 'Huyền bí - Giả Tưởng', icon: Wand2 },
    { id: '25', slug: 'kien-truc-xay-dung', name: 'Kiến Trúc - Xây Dựng', icon: DraftingCompass },
    { id: '26', slug: 'marketing-ban-hang', name: 'Marketing - Bán hàng', icon: Megaphone },
    { id: '27', slug: 'sach-giao-khoa', name: 'Sách Giáo Khoa', icon: BookOpen },
    { id: '28', slug: 'the-thao-nghe-thuat', name: 'Thể Thao - Nghệ Thuật', icon: Paintbrush },
    { id: '29', slug: 'tieu-thuyet-phuong-tay', name: 'Tiểu Thuyết Phương Tây', icon: BookCopy },
    { id: '30', slug: 'trinh-tham-hinh-su', name: 'Trinh Thám - Hình Sự', icon: Search },
    { id: '31', slug: 'truyen-ngan-ngon-tinh', name: 'Truyện Ngắn - Ngôn Tình', icon: Heart },
    { id: '32', slug: 'tu-vi-phong-thuy', name: 'Tử Vi - Phong Thủy', icon: Wind },
    { id: '33', slug: 'y-hoc-suc-khoe', name: 'Y Học - Sức Khỏe', icon: Stethoscope },
];

export const books: Book[] = [
  {
    id: '1',
    title: 'Vụ án Nhà tạo mẫu',
    author: 'Keigo Higashino',
    publicationYear: 2021,
    categoryId: '30',
    coverImageId: 'book-1',
    shortDescription: 'Một vụ án mạng bí ẩn trong giới thời trang.',
    description: 'Trong thế giới hào nhoáng của thời trang cao cấp, một nhà tạo mẫu nổi tiếng được tìm thấy đã chết. Thanh tra Kaga Kyoichiro phải dém dém từng lớp màn bí ẩn để tìm ra sự thật đằng sau những nụ cười giả tạo và tham vọng không đáy.',
    content: 'Chương 1: Ánh đèn sân khấu tắt... Màn đêm buông xuống trên sàn diễn thời trang Tokyo. Nhưng đối với nhà thiết kế tài hoa Reiko, đó là một màn đêm vĩnh viễn. Thi thể của cô được tìm thấy trong phòng làm việc, một cây kéo cắm sâu vào ngực. Không có dấu hiệu đột nhập, không có nhân chứng rõ ràng. Thanh tra Kaga Kyoichiro của Sở Cảnh sát Tokyo được giao phụ trách vụ án. Anh nhanh chóng nhận ra rằng, đằng sau vẻ ngoài lộng lẫy của ngành công nghiệp này là một thế giới đầy rẫy sự cạnh tranh khốc liệt, đố kỵ và những bí mật đen tối.'
  },
  {
    id: '2',
    title: 'Vũ trụ trong vỏ hạt dẻ',
    author: 'Stephen Hawking',
    publicationYear: 2001,
    categoryId: '3',
    coverImageId: 'book-2',
    shortDescription: 'Khám phá những bí ẩn của vũ trụ.',
    description: 'Stephen Hawking dẫn dắt người đọc vào một cuộc hành trình khám phá những ý tưởng tiên tiến nhất trong vật lý lý thuyết, từ thuyết tương đối rộng, cơ học lượng tử đến thuyết M và lỗ đen.',
    content: 'Chương 1: Lịch sử tương đối của thời gian... Albert Einstein đã thay đổi hoàn toàn cách chúng ta hiểu về không gian và thời gian. Thuyết tương đối hẹp và rộng của ông cho thấy không gian và thời gian không phải là những thực thể tuyệt đối mà có thể bị uốn cong bởi vật chất và năng lượng. Điều này dẫn đến những hệ quả kỳ lạ như sự giãn nở của thời gian và sự tồn tại của các lỗ đen, nơi mà lực hấp dẫn mạnh đến mức không gì, kể cả ánh sáng, có thể thoát ra.'
  },
  {
    id: '3',
    title: 'Súng, Vi trùng và Thép',
    author: 'Jared Diamond',
    publicationYear: 1997,
    categoryId: '15',
    coverImageId: 'book-3',
    shortDescription: 'Số phận của các xã hội loài người.',
    description: 'Tại sao các xã hội Á-Âu lại chinh phục và thay thế các xã hội khác? Jared Diamond lập luận rằng sự khác biệt về địa lý và môi trường, chứ không phải sinh học, đã định hình nên số phận của các nền văn minh.',
    content: 'Phần 1: Từ vườn địa đàng đến Cajamarca... Lịch sử loài người bắt đầu ở châu Phi. Trong hàng chục nghìn năm, con người đã di cư và định cư trên khắp các lục địa. Tuy nhiên, tốc độ phát triển của các xã hội lại rất khác nhau. Cuốn sách bắt đầu bằng câu hỏi của một người bạn New Guinea của tác giả: "Tại sao các người da trắng lại có nhiều hàng hóa đến vậy và mang chúng đến New Guinea, còn chúng tôi, những người da đen, lại có quá ít hàng hóa của riêng mình?" Để trả lời câu hỏi này, Diamond đưa chúng ta quay ngược thời gian, phân tích những lợi thế ban đầu mà một số khu vực có được, như sự sẵn có của các loài thực vật và động vật có thể thuần hóa.'
  },
  {
    id: '4',
    title: 'Bách khoa toàn thư về Động vật',
    author: 'Nhiều tác giả',
    publicationYear: 2018,
    categoryId: '27',
    coverImageId: 'book-4',
    shortDescription: 'Thế giới động vật đa dạng và kỳ thú.',
    description: 'Một cuốn sách tham khảo toàn diện, giới thiệu hàng ngàn loài động vật từ khắp nơi trên thế giới, với hình ảnh minh họa sống động và thông tin chi tiết về đặc điểm, môi trường sống và hành vi của chúng.',
    content: 'Mục: Động vật có vú... Động vật có vú (lớp Mammalia) là một nhóm động vật có xương sống đa dạng, đặc trưng bởi sự hiện diện của tuyến vú ở con cái, sản sinh ra sữa để nuôi con non, và có lông hoặc tóc. Chúng là loài máu nóng, có nghĩa là chúng có thể tự điều chỉnh nhiệt độ cơ thể. Bộ não của động vật có vú phát triển cao, đặc biệt là vùng vỏ não mới, cho phép chúng có những hành vi phức tạp và khả năng học hỏi cao. Ví dụ: Sư tử (Panthera leo) là một loài mèo lớn thuộc họ Mèo, sống ở châu Phi và Ấn Độ...'
  },
  {
    id: '5',
    title: 'Kẻ tầm da',
    author: 'Thomas Harris',
    publicationYear: 1981,
    categoryId: '30',
    coverImageId: 'book-5',
    shortDescription: 'Cuộc đối đầu cân não với một tên giết người hàng loạt.',
    description: 'Cựu điều tra viên FBI Will Graham được gọi trở lại để giúp truy bắt một kẻ giết người hàng loạt có biệt danh "The Tooth Fairy". Để hiểu được suy nghĩ của kẻ sát nhân, Graham phải đối mặt với một ác quỷ khác: Tiến sĩ Hannibal Lecter.',
    content: 'Chương 1: Will Graham tỉnh dậy trong mồ hôi lạnh. Cơn ác mộng cũ lại quay về, hình ảnh của Garrett Jacob Hobbs, kẻ mà anh đã bắn hạ, ám ảnh anh. Graham đã nghỉ hưu sớm sau vụ án đó, nhưng bây giờ, Jack Crawford, sếp cũ của anh tại FBI, lại tìm đến. Hai gia đình đã bị thảm sát một cách tàn bạo ở hai thành phố khác nhau, và FBI không có bất kỳ manh mối nào. Họ cần Graham, cần khả năng đặc biệt của anh để đồng cảm với những kẻ tâm thần, để nhìn thế giới qua đôi mắt của chúng.'
  },
  {
    id: '6',
    title: 'Lược sử vạn vật',
    author: 'Bill Bryson',
    publicationYear: 2003,
    categoryId: '3',
    coverImageId: 'book-6',
    shortDescription: 'Một cuộc du hành qua lịch sử khoa học.',
    description: 'Bill Bryson đã thực hiện một cuộc hành trình để tìm hiểu mọi thứ, từ Vụ Nổ Lớn đến sự trỗi dậy của nền văn minh, cố gắng trả lời những câu hỏi lớn nhất về vũ trụ và sự sống với sự hài hước và dễ hiểu.',
    content: 'Chương 1: Làm thế nào để xây dựng một vũ trụ... Để tạo ra một vũ trụ, không cần nhiều. Bạn chỉ cần một điểm kỳ dị, một điểm vô cùng nhỏ và đặc, sau đó để nó phát nổ. Vụ Nổ Lớn (Big Bang) không phải là một vụ nổ trong không gian, mà là sự giãn nở của chính không gian. Trong một phần tỷ của một giây đầu tiên, vũ trụ đã trải qua một giai đoạn giãn nở cực nhanh gọi là lạm phát, từ kích thước nhỏ hơn một nguyên tử đến lớn hơn một thiên hà. Tất cả vật chất và năng lượng chúng ta thấy ngày nay đều được tạo ra trong những khoảnh khắc đầu tiên đó.'
  },
    {
    id: '7',
    title: 'Nguồn gốc các loài',
    author: 'Charles Darwin',
    publicationYear: 1859,
    categoryId: '3',
    coverImageId: 'book-7',
    shortDescription: 'Nền tảng của sinh học tiến hóa.',
    description: 'Tác phẩm kinh điển của Charles Darwin đã giới thiệu lý thuyết khoa học rằng các quần thể tiến hóa qua các thế hệ thông qua một quá trình chọn lọc tự nhiên.',
    content: 'Giới thiệu: Khi ở trên tàu H.M.S. Beagle, với tư cách là một nhà tự nhiên học, tôi đã rất ấn tượng với một số sự thật nhất định trong sự phân bố của các sinh vật sống ở Nam Mỹ, và trong các mối quan hệ địa chất của các sinh vật hiện tại với các sinh vật trong quá khứ ở lục địa đó. Những sự thật này dường như đã làm sáng tỏ phần nào về nguồn gốc của các loài—bí ẩn của các bí ẩn, như nó đã được gọi bởi một trong những nhà triết học vĩ đại nhất của chúng ta.'
  },
  {
    id: '8',
    title: 'Atlas Thế giới',
    author: 'National Geographic',
    publicationYear: 2022,
    categoryId: '27',
    coverImageId: 'book-8',
    shortDescription: 'Khám phá thế giới qua những bản đồ chi tiết.',
    description: 'Một bộ sưu tập bản đồ toàn diện và đẹp mắt, bao gồm các bản đồ chính trị, vật lý và chuyên đề, cung cấp một cái nhìn sâu sắc về hành tinh của chúng ta.',
    content: 'Châu Á: Lục địa lớn nhất và đông dân nhất thế giới, nằm chủ yếu ở Đông và Bắc bán cầu. Nó có diện tích khoảng 44,579,000 km vuông, chiếm khoảng 30% tổng diện tích đất liền của Trái Đất. Dãy Himalaya, dãy núi cao nhất thế giới, là một đặc điểm địa lý nổi bật, với đỉnh Everest cao 8,848 mét so với mực nước biển.'
  },
  {
    id: '9',
    title: 'Mật mã Da Vinci',
    author: 'Dan Brown',
    publicationYear: 2003,
    categoryId: '30',
    coverImageId: 'book-9',
    shortDescription: 'Cuộc săn tìm Chén Thánh huyền thoại.',
    description: 'Nhà biểu tượng học Robert Langdon bị cuốn vào một cuộc truy tìm kho báu đầy nguy hiểm sau một vụ giết người tại bảo tàng Louvre, lần theo những manh mối được che giấu trong các tác phẩm của Leonardo da Vinci.',
    content: 'Lời mở đầu: Jacques Saunière, người quản lý nổi tiếng của bảo tàng Louvre, lảo đảo đi qua mái vòm của Đại Sảnh. Ông bám lấy bức tranh Caravaggio gần nhất, nhìn vào những hình bóng trong bóng tối. Một người đàn ông to lớn mặc áo choàng đang tiến lại gần. "Tôi đã nói cho ông sự thật," Saunière hổn hển. "Tôi sẽ không nói dối." "Ngươi và các anh em của ngươi sở hữu thứ không thuộc về các ngươi." Kẻ tấn công giơ khẩu súng lên. Một tiếng nổ vang dội. Saunière co rúm người lại vì đau đớn...'
  },
  {
    id: '10',
    title: 'Gen vị kỷ',
    author: 'Richard Dawkins',
    publicationYear: 1976,
    categoryId: '3',
    coverImageId: 'book-10',
    shortDescription: 'Quan điểm tiến hóa lấy gen làm trung tâm.',
    description: 'Dawkins lập luận rằng đơn vị cơ bản của chọn lọc tự nhiên không phải là loài hay cá thể, mà là gen. Các sinh vật chỉ là "cỗ máy tồn tại" được các gen xây dựng để bảo vệ và nhân bản chính chúng.',
    content: 'Chương 1: Tại sao lại có con người? Sự sống thông minh trên một hành tinh chỉ thực sự trưởng thành khi nó lần đầu tiên tìm ra lý do cho sự tồn tại của chính mình. Nếu các sinh vật cao cấp từ không gian từng đến thăm Trái Đất, câu hỏi đầu tiên họ sẽ hỏi để đánh giá trình độ văn minh của chúng ta là: "Họ đã khám phá ra tiến hóa chưa?" Cuốn sách này không nhằm mục đích ủng hộ một đạo đức dựa trên sự tiến hóa. Nó nhằm mục đích khám phá những gì mà sự tiến hóa vị kỷ có thể ngụ ý.'
  },
    {
    id: '11',
    title: 'Tư duy nhanh và chậm',
    author: 'Daniel Kahneman',
    publicationYear: 2011,
    categoryId: '17',
    coverImageId: 'book-11',
    shortDescription: 'Hai hệ thống định hình cách chúng ta suy nghĩ.',
    description: 'Nhà tâm lý học đoạt giải Nobel Daniel Kahneman giải thích hai hệ thống tư duy: Hệ thống 1 nhanh, trực quan và cảm tính; và Hệ thống 2 chậm, có chủ ý và logic hơn.',
    content: 'Phần 1: Hai hệ thống. Để quan sát tâm trí của bạn ở chế độ tự động, hãy nhìn vào bức ảnh một người phụ nữ. Bạn biết ngay cô ấy đang tức giận. Bạn đã đi từ một hình ảnh của một khuôn mặt đến kết luận rằng cô ấy tức giận một cách nhanh chóng và tự động. Đây là ví dụ về tư duy nhanh. Bây giờ, hãy xem xét phép tính: 17 × 24. Bạn biết ngay đây là một bài toán nhân, và có thể bạn biết rằng bạn có thể giải nó, nhưng bạn cũng biết rằng câu trả lời không xuất hiện ngay trong đầu. Đây là ví dụ về tư duy chậm.'
  },
  {
    id: '12',
    title: 'Bách khoa tri thức',
    author: 'DK',
    publicationYear: 2020,
    categoryId: '27',
    coverImageId: 'book-12',
    shortDescription: 'Cẩm nang tri thức cho mọi lứa tuổi.',
    description: 'Tổng hợp kiến thức từ khoa học, công nghệ, tự nhiên, lịch sử, văn hóa và vũ trụ, được trình bày một cách trực quan và hấp dẫn.',
    content: 'Khoa học và Công nghệ: Internet là gì? Internet là một mạng lưới máy tính toàn cầu kết nối hàng tỷ thiết bị. Nó hoạt động bằng cách sử dụng một bộ giao thức chuẩn hóa (TCP/IP). Dữ liệu được chia thành các gói nhỏ, được gửi qua mạng và lắp ráp lại tại điểm đến. World Wide Web, thường bị nhầm lẫn với Internet, thực chất là một hệ thống thông tin các tài liệu siêu văn bản được truy cập thông qua Internet.'
  }
];

export function getCategoryById(id: string): Category | undefined {
  return categories.find(category => category.id === id);
}

export function getBookById(id: string): Book | undefined {
  return books.find(book => book.id === id);
}

export function getBooksByCategoryId(categoryId: string): Book[] {
  return books.filter(book => book.categoryId === categoryId);
}

export function getBooksByCategorySlug(slug: string): { category: Category | undefined, books: Book[] } {
  const category = categories.find(cat => cat.slug === slug);
  if (!category) {
    return { category: undefined, books: [] };
  }
  return { category, books: getBooksByCategoryId(category.id) };
}

export function getPlaceholderImage(imageId: string): ImagePlaceholder | undefined {
    return PlaceHolderImages.find(img => img.id === imageId);
}
