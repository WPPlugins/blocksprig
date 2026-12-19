import { useBlockProps, RichText } from '@wordpress/block-editor';

export default function save( { attributes } ) {
	const { members, columns, imageShape } = attributes;

	const blockProps = useBlockProps.save( {
		className: `blocksprig-team blocksprig-team--${ imageShape }`,
		style: { '--blocksprig-columns': columns },
	} );

	return (
		<div { ...blockProps }>
			<div className="blocksprig-team__grid">
				{ members.map( ( member, index ) => (
					<div className="blocksprig-team__member" key={ index }>
						{ member.imageUrl && (
							<img
								className={ `blocksprig-team__photo${
									member.imageId
										? ` wp-image-${ member.imageId }`
										: ''
								}` }
								src={ member.imageUrl }
								alt={ member.imageAlt || '' }
								loading="lazy"
							/>
						) }
						<RichText.Content
							tagName="h3"
							className="blocksprig-team__name"
							value={ member.name }
						/>
						{ member.role && (
							<RichText.Content
								tagName="p"
								className="blocksprig-team__role"
								value={ member.role }
							/>
						) }
						{ member.bio && (
							<RichText.Content
								tagName="p"
								className="blocksprig-team__bio"
								value={ member.bio }
							/>
						) }
						{ ( member.linkedin || member.twitter ) && (
							<ul className="blocksprig-team__social">
								{ member.linkedin && (
									<li>
										<a
											href={ member.linkedin }
											target="_blank"
											rel="noopener noreferrer"
										>
											LinkedIn
										</a>
									</li>
								) }
								{ member.twitter && (
									<li>
										<a
											href={ member.twitter }
											target="_blank"
											rel="noopener noreferrer"
										>
											X / Twitter
										</a>
									</li>
								) }
							</ul>
						) }
					</div>
				) ) }
			</div>
		</div>
	);
}
